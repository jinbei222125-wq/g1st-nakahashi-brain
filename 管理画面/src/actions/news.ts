'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { writeFile } from 'fs/promises'
import { join } from 'path'
import { v4 as uuidv4 } from 'uuid'
import { getTodayDateString } from '@/lib/utils'
import { checkAdminAuth } from '@/lib/auth'

export interface NewsFormData {
  title: string
  type: string
  date: string
  imageFile?: File | null
  existingImagePath?: string | null
}

export interface NewsValidationError {
  title?: string
  type?: string
  date?: string
  image?: string
  _form?: string
}

/**
 * 画像ファイルを保存し、パスを返す
 */
async function saveImageFile(file: File): Promise<string> {
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  // ファイル拡張子を取得
  const extension = file.name.split('.').pop() || 'jpg'
  const fileName = `${uuidv4()}.${extension}`
  const uploadDir = join(process.cwd(), 'public', 'uploads')

  // ディレクトリが存在しない場合は作成（簡易実装）
  const fs = await import('fs/promises')
  try {
    await fs.access(uploadDir)
  } catch {
    await fs.mkdir(uploadDir, { recursive: true })
  }

  const filePath = join(uploadDir, fileName)
  await writeFile(filePath, buffer)

  return `/uploads/${fileName}`
}

/**
 * 既存の画像ファイルを削除
 */
async function deleteImageFile(imagePath: string): Promise<void> {
  if (!imagePath) return

  try {
    const fs = await import('fs/promises')
    const filePath = join(process.cwd(), 'public', imagePath)
    await fs.unlink(filePath)
  } catch (error) {
    console.error('Failed to delete image file:', error)
    // エラーが発生しても処理は続行
  }
}

/**
 * バリデーション
 */
function validateNewsForm(data: NewsFormData): NewsValidationError {
  const errors: NewsValidationError = {}

  if (!data.title || data.title.trim() === '') {
    errors.title = 'タイトルは必須です'
  } else if (data.title.length > 100) {
    errors.title = 'タイトルは100文字以内で入力してください'
  }

  if (!data.type || data.type.trim() === '') {
    errors.type = '種別は必須です'
  }

  if (!data.date || data.date.trim() === '') {
    errors.date = '日付は必須です'
  } else {
    // YYYY-MM-DD形式のチェック
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/
    if (!dateRegex.test(data.date)) {
      errors.date = '日付はYYYY-MM-DD形式で入力してください'
    }
  }

  return errors
}

/**
 * NEWS記事を作成
 */
export async function createNews(
  formData: FormData
): Promise<{ success: boolean; errors?: NewsValidationError; id?: string }> {
  // 認証チェック
  const isAuthenticated = await checkAdminAuth()
  if (!isAuthenticated) {
    return {
      success: false,
      errors: {
        _form: '認証が必要です。正しいトークンを設定してください。',
      },
    }
  }

  try {
    const title = formData.get('title') as string
    const type = formData.get('type') as string
    const date = formData.get('date') as string || getTodayDateString()
    const imageFile = formData.get('image') as File | null

    const newsData: NewsFormData = {
      title,
      type,
      date,
      imageFile: imageFile && imageFile.size > 0 ? imageFile : null,
    }

    const errors = validateNewsForm(newsData)
    if (Object.keys(errors).length > 0) {
      return { success: false, errors }
    }

    let imagePath: string | null = null

    if (newsData.imageFile) {
      imagePath = await saveImageFile(newsData.imageFile)
    }

    const news = await prisma.news.create({
      data: {
        title: newsData.title.trim(),
        type: newsData.type,
        date: newsData.date,
        imagePath,
      },
    })

    revalidatePath('/admin/news')
    return { success: true, id: news.id }
  } catch (error) {
    console.error('Failed to create news:', error)
    return {
      success: false,
      errors: {
        _form: '記事の作成に失敗しました。もう一度お試しください。',
      },
    }
  }
}

/**
 * NEWS記事を更新
 */
export async function updateNews(
  id: string,
  formData: FormData
): Promise<{ success: boolean; errors?: NewsValidationError }> {
  // 認証チェック
  const isAuthenticated = await checkAdminAuth()
  if (!isAuthenticated) {
    return {
      success: false,
      errors: {
        _form: '認証が必要です。正しいトークンを設定してください。',
      },
    }
  }

  try {
    const title = formData.get('title') as string
    const type = formData.get('type') as string
    const date = formData.get('date') as string
    const imageFile = formData.get('image') as File | null
    const existingImagePath = formData.get('existingImagePath') as string | null
    const shouldDeleteImage = formData.get('deleteImage') === 'true'

    const newsData: NewsFormData = {
      title,
      type,
      date,
      imageFile: imageFile && imageFile.size > 0 ? imageFile : null,
      existingImagePath,
    }

    const errors = validateNewsForm(newsData)
    if (Object.keys(errors).length > 0) {
      return { success: false, errors }
    }

    let imagePath: string | null = existingImagePath || null

    // 新しい画像がアップロードされた場合
    if (newsData.imageFile) {
      // 既存の画像を削除
      if (existingImagePath) {
        await deleteImageFile(existingImagePath)
      }
      imagePath = await saveImageFile(newsData.imageFile)
    } else if (shouldDeleteImage && existingImagePath) {
      // 画像削除が要求された場合
      await deleteImageFile(existingImagePath)
      imagePath = null
    }

    await prisma.news.update({
      where: { id },
      data: {
        title: newsData.title.trim(),
        type: newsData.type,
        date: newsData.date,
        imagePath,
      },
    })

    revalidatePath('/admin/news')
    revalidatePath(`/admin/news/${id}/edit`)
    return { success: true }
  } catch (error) {
    console.error('Failed to update news:', error)
    return {
      success: false,
      errors: {
        _form: '記事の更新に失敗しました。もう一度お試しください。',
      },
    }
  }
}

/**
 * NEWS記事を削除
 */
export async function deleteNews(
  id: string
): Promise<{ success: boolean; error?: string }> {
  // 認証チェック
  const isAuthenticated = await checkAdminAuth()
  if (!isAuthenticated) {
    return {
      success: false,
      error: '認証が必要です。正しいトークンを設定してください。',
    }
  }

  try {
    // 画像ファイルも削除
    const news = await prisma.news.findUnique({
      where: { id },
      select: { imagePath: true },
    })

    if (news?.imagePath) {
      await deleteImageFile(news.imagePath)
    }

    await prisma.news.delete({
      where: { id },
    })

    revalidatePath('/admin/news')
    return { success: true }
  } catch (error) {
    console.error('Failed to delete news:', error)
    return {
      success: false,
      error: '記事の削除に失敗しました。もう一度お試しください。',
    }
  }
}

/**
 * NEWS記事一覧を取得
 */
export async function getNewsList(typeFilter?: string) {
  const where = typeFilter ? { type: typeFilter } : {}
  
  const newsList = await prisma.news.findMany({
    where,
    orderBy: {
      date: 'desc',
    },
  })

  return newsList
}

/**
 * NEWS記事を取得
 */
export async function getNews(id: string) {
  const news = await prisma.news.findUnique({
    where: { id },
  })

  return news
}


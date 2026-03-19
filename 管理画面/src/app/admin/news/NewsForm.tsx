'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { NEWS_TYPES, formatDateWithDayOfWeek } from '@/lib/utils'
import { createNews, updateNews, NewsValidationError } from '@/actions/news'
import Image from 'next/image'

interface NewsFormProps {
  action: (formData: FormData) => Promise<{ success: boolean; errors?: NewsValidationError }>
  initialData?: {
    title?: string
    type?: string
    date?: string
    imagePath?: string | null
  }
  initialDate?: string
}

export function NewsForm({ action, initialData, initialDate }: NewsFormProps) {
  const router = useRouter()
  const [title, setTitle] = useState(initialData?.title || '')
  const [type, setType] = useState(initialData?.type || '')
  const [date, setDate] = useState(initialData?.date || initialDate || '')
  const [imagePreview, setImagePreview] = useState<string | null>(
    initialData?.imagePath || null
  )
  const [errors, setErrors] = useState<NewsValidationError>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // 日付が変更されたときに曜日を自動更新（表示のみ）
  const [dateWithDayOfWeek, setDateWithDayOfWeek] = useState<string>('')

  useEffect(() => {
    if (date) {
      setDateWithDayOfWeek(formatDateWithDayOfWeek(date))
    } else {
      setDateWithDayOfWeek('')
    }
  }, [date])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveImage = () => {
    setImagePreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})

    const formData = new FormData(e.currentTarget)
    
    // 既存の画像パスを保持（編集時）
    if (initialData?.imagePath && !imagePreview?.startsWith('data:')) {
      formData.append('existingImagePath', initialData.imagePath)
    }

    // 画像が削除された場合
    if (!imagePreview && initialData?.imagePath) {
      formData.append('deleteImage', 'true')
    }

    const result = await action(formData)

    if (result.success) {
      router.push('/admin/news')
      router.refresh()
    } else {
      setErrors(result.errors || {})
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-6">
      {errors._form && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {errors._form}
        </div>
      )}

      {/* タイトル */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          記事タイトル <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
          required
          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        <div className="flex justify-between mt-1">
          {errors.title && (
            <span className="text-sm text-red-600">{errors.title}</span>
          )}
          <span className="text-sm text-gray-500 ml-auto">{title.length}/100</span>
        </div>
      </div>

      {/* 種別 */}
      <div>
        <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
          種別 <span className="text-red-500">*</span>
        </label>
        <select
          id="type"
          name="type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          required
          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
            errors.type ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">選択してください</option>
          {NEWS_TYPES.map((newsType) => (
            <option key={newsType.value} value={newsType.value}>
              {newsType.label}
            </option>
          ))}
        </select>
        {errors.type && (
          <span className="text-sm text-red-600 mt-1 block">{errors.type}</span>
        )}
      </div>

      {/* 更新日 */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
          更新日 <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          id="date"
          name="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 ${
            errors.date ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {dateWithDayOfWeek && (
          <p className="mt-2 text-sm text-gray-600">
            表示形式: <span className="font-medium">{dateWithDayOfWeek}</span>
          </p>
        )}
        {errors.date && (
          <span className="text-sm text-red-600 mt-1 block">{errors.date}</span>
        )}
      </div>

      {/* 画像 */}
      <div>
        <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
          画像（サムネ）
        </label>
        <input
          ref={fileInputRef}
          type="file"
          id="image"
          name="image"
          accept="image/*"
          onChange={handleImageChange}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        {imagePreview && (
          <div className="mt-4 relative">
            <div className="w-48 h-48 relative border border-gray-300 rounded overflow-hidden">
              {imagePreview.startsWith('data:') ? (
                <img
                  src={imagePreview}
                  alt="プレビュー"
                  className="w-full h-full object-cover"
                />
              ) : (
                <Image
                  src={imagePreview}
                  alt="現在の画像"
                  fill
                  className="object-cover"
                />
              )}
            </div>
            <button
              type="button"
              onClick={handleRemoveImage}
              className="mt-2 px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
            >
              画像を削除
            </button>
          </div>
        )}
        {errors.image && (
          <span className="text-sm text-red-600 mt-1 block">{errors.image}</span>
        )}
      </div>

      {/* ボタン */}
      <div className="flex justify-end space-x-4 pt-4 border-t">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          disabled={isSubmitting}
        >
          キャンセル
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? '保存中...' : '保存'}
        </button>
      </div>
    </form>
  )
}


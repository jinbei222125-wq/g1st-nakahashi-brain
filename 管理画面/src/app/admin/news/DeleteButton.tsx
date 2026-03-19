'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { deleteNews } from '@/actions/news'

interface DeleteButtonProps {
  newsId: string
  newsTitle: string
}

export function DeleteButton({ newsId, newsTitle }: DeleteButtonProps) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleDelete = async () => {
    if (!confirm(`「${newsTitle}」を削除してもよろしいですか？`)) {
      return
    }

    setIsDeleting(true)
    const result = await deleteNews(newsId)

    if (result.success) {
      router.push('/admin/news')
      router.refresh()
    } else {
      alert(result.error || '削除に失敗しました')
      setIsDeleting(false)
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className="text-red-600 hover:text-red-900 disabled:text-gray-400 disabled:cursor-not-allowed"
    >
      {isDeleting ? '削除中...' : '削除'}
    </button>
  )
}


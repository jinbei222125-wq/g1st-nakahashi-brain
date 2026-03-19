import { createNews } from '@/actions/news'
import { getTodayDateString, NEWS_TYPES } from '@/lib/utils'
import Link from 'next/link'
import { NewsForm } from '../NewsForm'

export default function NewNewsPage() {
  const today = getTodayDateString()

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">NEWS記事 新規作成</h2>
        <Link
          href="/admin/news"
          className="text-gray-600 hover:text-gray-900"
        >
          ← 一覧に戻る
        </Link>
      </div>

      <NewsForm action={createNews} initialDate={today} />
    </div>
  )
}


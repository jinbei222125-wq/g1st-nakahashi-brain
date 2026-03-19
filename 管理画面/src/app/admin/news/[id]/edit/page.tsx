import { getNews, updateNews } from '@/actions/news'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { NewsForm } from '../../NewsForm'

export default async function EditNewsPage({
  params,
}: {
  params: { id: string }
}) {
  const news = await getNews(params.id)

  if (!news) {
    notFound()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">NEWS記事 編集</h2>
        <Link
          href="/admin/news"
          className="text-gray-600 hover:text-gray-900"
        >
          ← 一覧に戻る
        </Link>
      </div>

      <NewsForm
        action={(formData) => updateNews(params.id, formData)}
        initialData={{
          title: news.title,
          type: news.type,
          date: news.date,
          imagePath: news.imagePath,
        }}
      />
    </div>
  )
}


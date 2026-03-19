export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          NEWS管理画面
        </h1>
        <p className="text-gray-600 mb-8">
          管理画面にアクセスするには、正しい認証トークンが必要です。
        </p>
        <a
          href="/admin/news"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          管理画面へ
        </a>
      </div>
    </div>
  )
}


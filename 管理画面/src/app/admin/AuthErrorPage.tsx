'use client'

export function AuthErrorPage() {
  const handleSetToken = () => {
    const token = prompt('認証トークンを入力してください:', '')
    if (token) {
      localStorage.setItem('adminToken', token)
      const expiryDate = new Date()
      expiryDate.setDate(expiryDate.getDate() + 30)
      document.cookie = `admin-token=${token}; expires=${expiryDate.toUTCString()}; path=/; SameSite=Lax`
      window.location.reload()
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md">
        <h1 className="text-2xl font-bold text-red-600 mb-4">認証エラー</h1>
        <p className="text-gray-700 mb-4">
          管理画面へのアクセスには認証が必要です。
        </p>
        <div className="bg-gray-50 p-4 rounded text-sm">
          <p className="font-semibold mb-2">開発環境での設定方法:</p>
          <ol className="list-decimal list-inside space-y-1 text-gray-600">
            <li>ブラウザの開発者ツール（F12）を開く</li>
            <li>コンソールタブで以下を実行:</li>
          </ol>
          <code className="block mt-2 p-2 bg-white rounded border text-xs">
            localStorage.setItem('adminToken', 'your-secret-admin-token-here');
          </code>
          <p className="mt-2 text-gray-600 text-xs">
            ※ .envファイルのADMIN_TOKENと同じ値を設定してください
          </p>
          <button
            onClick={handleSetToken}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            トークンを設定して再読み込み
          </button>
        </div>
      </div>
    </div>
  )
}


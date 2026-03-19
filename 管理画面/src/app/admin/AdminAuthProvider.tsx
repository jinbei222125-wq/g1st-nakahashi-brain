'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * クライアント側で認証トークンをクッキーに設定するためのプロバイダー
 * 
 * 開発環境では、localStorageに保存されたトークンをクッキーに設定します。
 * これにより、Middlewareで認証チェックが行われます。
 */
export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    // /admin配下のページでのみ実行
    if (typeof window !== 'undefined' && pathname?.startsWith('/admin')) {
      // localStorageからトークンを取得
      const token = localStorage.getItem('adminToken')
      
      if (token) {
        // クッキーにトークンを設定（30日間有効）
        const expiryDate = new Date()
        expiryDate.setDate(expiryDate.getDate() + 30)
        document.cookie = `admin-token=${token}; expires=${expiryDate.toUTCString()}; path=/; SameSite=Lax`
      } else {
        console.warn(
          '認証トークンが設定されていません。\n' +
          'ブラウザのコンソールで以下のコマンドを実行してください：\n' +
          `localStorage.setItem("adminToken", "${process.env.NEXT_PUBLIC_ADMIN_TOKEN || 'your-secret-admin-token-here'}");\n` +
          'その後、ページをリロードしてください。'
        )
      }
    }
  }, [pathname])

  return <>{children}</>
}


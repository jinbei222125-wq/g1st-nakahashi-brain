import { headers, cookies } from 'next/headers'

/**
 * 管理画面の認証チェック
 * リクエストヘッダーまたはクッキーの x-admin-token / admin-token が環境変数 ADMIN_TOKEN と一致するか確認
 */
export async function checkAdminAuth(): Promise<boolean> {
  const headersList = await headers()
  const cookieStore = await cookies()
  
  // ヘッダーまたはクッキーからトークンを取得
  const adminToken = 
    headersList.get('x-admin-token') || 
    cookieStore.get('admin-token')?.value || 
    ''
  
  const expectedToken = process.env.ADMIN_TOKEN

  if (!expectedToken) {
    console.error('ADMIN_TOKEN is not set in environment variables')
    return false
  }

  return adminToken === expectedToken
}

/**
 * クライアント側でトークンを設定するためのヘルパー
 */
export function getAuthHeaders() {
  if (typeof window === 'undefined') return {}
  
  const token = localStorage.getItem('adminToken')
  if (!token) return {}
  
  return {
    'x-admin-token': token,
  }
}


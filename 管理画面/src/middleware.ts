import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // /admin 配下のパスのみチェック
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // クッキーからトークンを取得（優先）
    let adminToken = request.cookies.get('admin-token')?.value

    // クッキーにない場合は、リクエストヘッダーから取得
    if (!adminToken) {
      adminToken = request.headers.get('x-admin-token') || ''
    }

    const expectedToken = process.env.ADMIN_TOKEN

    // トークンが一致しない場合は401を返す
    if (!expectedToken || adminToken !== expectedToken) {
      return new NextResponse(
        JSON.stringify({ error: '認証が必要です' }),
        {
          status: 401,
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
    }

    // トークンが一致する場合、リクエストヘッダーに設定
    const response = NextResponse.next()
    response.headers.set('x-admin-token', adminToken)
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/admin/:path*',
}


import { checkAdminAuth } from '@/lib/auth'
import Link from 'next/link'
import { AdminAuthProvider } from './AdminAuthProvider'
import { AuthErrorPage } from './AuthErrorPage'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const isAuthenticated = await checkAdminAuth()

  if (!isAuthenticated) {
    return <AuthErrorPage />
  }

  return (
    <AdminAuthProvider>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-2xl font-bold text-gray-900">管理画面</h1>
              <nav className="flex space-x-4">
                <Link
                  href="/admin/news"
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  NEWS
                </Link>
              </nav>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </div>
    </AdminAuthProvider>
  )
}


'use client'

import { NEWS_TYPES } from '@/lib/utils'
import { useRouter, useSearchParams } from 'next/navigation'

export function NewsFilter({ currentType }: { currentType: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleFilterChange = (type: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (type) {
      params.set('type', type)
    } else {
      params.delete('type')
    }
    router.push(`/admin/news?${params.toString()}`)
  }

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        種別でフィルタ
      </label>
      <select
        value={currentType}
        onChange={(e) => handleFilterChange(e.target.value)}
        className="block w-64 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
      >
        <option value="">すべて</option>
        {NEWS_TYPES.map((type) => (
          <option key={type.value} value={type.value}>
            {type.label}
          </option>
        ))}
      </select>
    </div>
  )
}


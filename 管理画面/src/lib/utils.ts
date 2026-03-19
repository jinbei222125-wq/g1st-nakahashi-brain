/**
 * 日付文字列（YYYY-MM-DD）を曜日付きの形式（YYYY-MM-DD（曜））に変換
 */
export function formatDateWithDayOfWeek(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  const days = ['日', '月', '火', '水', '木', '金', '土']
  const dayOfWeek = days[date.getDay()]
  return `${dateStr}（${dayOfWeek}）`
}

/**
 * 今日の日付をYYYY-MM-DD形式で返す
 */
export function getTodayDateString(): string {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

/**
 * 種別のオプション（後から増やしやすいように配列で管理）
 */
export const NEWS_TYPES = [
  { value: 'お知らせ', label: 'お知らせ' },
  { value: 'プレスリリース', label: 'プレスリリース' },
  { value: 'イベント', label: 'イベント' },
] as const

export type NewsType = typeof NEWS_TYPES[number]['value']


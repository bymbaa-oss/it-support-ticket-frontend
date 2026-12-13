import { CATEGORY_LABEL, STATUS_META } from '@/constants'
import type { Category, DashboardStats, Status, Ticket } from '@/types'

const countBy = <K extends string>(keys: K[], items: Ticket[], pick: (t: Ticket) => K) => {
  const result = Object.fromEntries(keys.map((k) => [k, 0])) as Record<K, number>
  items.forEach((item) => (result[pick(item)] += 1))
  return result
}

export const buildDashboardStats = (tickets: Ticket[], recentLimit = 5): DashboardStats => ({
  total: tickets.length,
  byStatus: countBy(Object.keys(STATUS_META) as Status[], tickets, (t) => t.status),
  byCategory: countBy(Object.keys(CATEGORY_LABEL) as Category[], tickets, (t) => t.category),
  recent: [...tickets].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, recentLimit),
})

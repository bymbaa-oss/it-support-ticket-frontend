import { describe, expect, it } from 'vitest'
import { seedTickets } from '@/mocks/data'
import { buildDashboardStats } from './stats'

describe('dashboard статистик', () => {
  it('төлөв болон ангиллын нийлбэр нийт тоотой тэнцэнэ', () => {
    const stats = buildDashboardStats(seedTickets)
    const sum = (values: Record<string, number>) => Object.values(values).reduce((a, b) => a + b, 0)
    expect(stats.total).toBe(seedTickets.length)
    expect(sum(stats.byStatus)).toBe(stats.total)
    expect(sum(stats.byCategory)).toBe(stats.total)
  })

  it('сүүлийн хүсэлтийг шинэ нь эхэндээ эрэмбэлнэ', () => {
    const { recent } = buildDashboardStats(seedTickets, 3)
    expect(recent.map((t) => t.id)).toEqual(['t12', 't11', 't10'])
  })

  it('хоосон өгөгдөлд тэг буцаана', () => {
    expect(buildDashboardStats([]).total).toBe(0)
  })
})

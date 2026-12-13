import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { useAuthStore } from '@/app/store/authStore'
import { server } from '@/test/setup'
import { loginAs } from '@/test/utils'
import { ticketService } from './ticketService'

const input = {
  title: 'Хулгана ажиллахгүй',
  description: 'Хулгана огт хөдлөхгүй байна.',
  category: 'HARDWARE',
  priority: 'LOW',
} as const

describe('ticketService', () => {
  it('хуудаслаж, шүүж буцаана', async () => {
    loginAs('u2')
    const page2 = await ticketService.list({ page: 2, pageSize: 5 })
    expect(page2.data).toHaveLength(5)
    expect(page2.meta.total).toBe(12)

    const open = await ticketService.list({ status: 'OPEN', search: 'wi-fi' })
    expect(open.data.map((t) => t.ticketNumber)).toEqual(['IT-0003'])
  })

  it('ажилтан хүсэлт үүсгэхэд OPEN төлөвтэй, түүхтэй болно', async () => {
    loginAs('u1')
    const ticket = await ticketService.create(input)
    expect(ticket).toMatchObject({ status: 'OPEN', assignedTo: null, createdBy: 'u1' })
    expect(await ticketService.history(ticket.id)).toHaveLength(1)
  })

  it('өөр хүний хүсэлтэд 403 буцаана', async () => {
    loginAs('u4')
    await expect(ticketService.get('t1')).rejects.toMatchObject({ status: 403 })
  })

  it('буруу төлөв шилжилтэд 409 буцаана', async () => {
    loginAs('u2')
    await expect(ticketService.changeStatus('t1', 'CLOSED')).rejects.toMatchObject({ status: 409 })
  })

  it('IT ажилтан хүлээн авахад өөрт нь хуваарилагдана', async () => {
    loginAs('u2')
    const ticket = await ticketService.changeStatus('t1', 'IN_PROGRESS')
    expect(ticket.assignedTo).toBe('u2')
  })

  it('401 хариу ирвэл session цэвэрлэнэ', async () => {
    loginAs('u2')
    server.use(http.get('*/tickets/t1', () => new HttpResponse(null, { status: 401 })))
    await expect(ticketService.get('t1')).rejects.toMatchObject({ status: 401 })
    expect(useAuthStore.getState().user).toBeNull()
  })

  it('сүлжээний алдааг ойлгомжтой мессеж болгоно', async () => {
    loginAs('u2')
    server.use(http.get('*/tickets/t1', () => HttpResponse.error()))
    await expect(ticketService.get('t1')).rejects.toMatchObject({ code: 'NETWORK_ERROR' })
  })
})

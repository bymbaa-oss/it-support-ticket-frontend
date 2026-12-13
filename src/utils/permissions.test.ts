import { describe, expect, it } from 'vitest'
import { seedTickets, seedUsers } from '@/mocks/data'
import type { Status, Ticket } from '@/types'
import { allowedTransitions, canEditTicket, canViewTicket } from './permissions'

const [employee, support, admin, otherEmployee] = seedUsers
const ticket = (status: Status): Ticket => ({ ...seedTickets[0], status, createdBy: employee.id })

describe('эрхийн дүрэм', () => {
  it('ажилтан зөвхөн өөрийн хүсэлтийг харна', () => {
    expect(canViewTicket(employee, ticket('OPEN'))).toBe(true)
    expect(canViewTicket(otherEmployee, ticket('OPEN'))).toBe(false)
    expect(canViewTicket(admin, ticket('OPEN'))).toBe(true)
  })

  it('ажилтан зөвхөн OPEN төлөвтэй хүсэлтээ засна', () => {
    expect(canEditTicket(employee, ticket('OPEN'))).toBe(true)
    expect(canEditTicket(employee, ticket('IN_PROGRESS'))).toBe(false)
    expect(canEditTicket(support, ticket('CLOSED'))).toBe(false)
  })

  it.each([
    ['OPEN', ['IN_PROGRESS']],
    ['IN_PROGRESS', ['RESOLVED']],
    ['RESOLVED', ['CLOSED', 'IN_PROGRESS']],
    ['CLOSED', []],
  ] as const)('IT ажилтан %s төлөвөөс зөв шилжүүлнэ', (from, expected) => {
    expect(allowedTransitions(support, ticket(from))).toEqual(expected)
  })

  it('админ төлөв өөрчлөхгүй', () => {
    expect(allowedTransitions(admin, ticket('OPEN'))).toEqual([])
  })
})

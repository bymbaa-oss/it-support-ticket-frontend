/**
 * Эрхийн дүрмийн НЭГ эх сурвалж. UI болон mock server хоёулаа эндээс уншина.
 * Анхаар: frontend-ийн шалгалт бол бодит аюулгүй байдлын хамгаалалт биш.
 * Бодит backend эдгээр дүрмийг сервер талд заавал давхар шалгана.
 */
import type { Status, Ticket, User } from '@/types'

const TRANSITIONS: Record<Status, Status[]> = {
  OPEN: ['IN_PROGRESS'],
  IN_PROGRESS: ['RESOLVED'],
  RESOLVED: ['CLOSED', 'IN_PROGRESS'],
  CLOSED: [],
}

export const canViewTicket = (user: User, ticket: Ticket) =>
  user.role !== 'EMPLOYEE' || ticket.createdBy === user.id

export const canCreateTicket = (user: User) => user.role === 'EMPLOYEE'

export const canEditTicket = (user: User, ticket: Ticket) => {
  if (ticket.status === 'CLOSED') return false
  if (user.role === 'IT_SUPPORT') return true
  return user.role === 'EMPLOYEE' && ticket.createdBy === user.id && ticket.status === 'OPEN'
}

export const canAssignTicket = (user: User, ticket: Ticket) =>
  user.role === 'IT_SUPPORT' && ticket.status !== 'CLOSED'

/** Тухайн хэрэглэгч энэ хүсэлтийг ямар төлөв рүү шилжүүлж болох вэ */
export const allowedTransitions = (user: User, ticket: Ticket): Status[] => {
  const next = TRANSITIONS[ticket.status]
  if (user.role === 'IT_SUPPORT') return next
  // Ажилтан өөрийн шийдвэрлэгдсэн хүсэлтийг хаах эсвэл дахин нээх эрхтэй
  if (user.role === 'EMPLOYEE' && ticket.createdBy === user.id && ticket.status === 'RESOLVED') {
    return next
  }
  return []
}

export const canComment = (user: User, ticket: Ticket) =>
  ticket.status !== 'CLOSED' && canViewTicket(user, ticket)

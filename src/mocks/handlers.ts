import { delay, http, HttpResponse } from 'msw'
import { CATEGORY_LABEL, PAGE_SIZE, PRIORITY_META, STATUS_META } from '@/constants'
import type { Status, Ticket, TicketInput, User } from '@/types'
import {
  allowedTransitions,
  canAssignTicket,
  canComment,
  canCreateTicket,
  canEditTicket,
  canViewTicket,
} from '@/utils/permissions'
import { buildDashboardStats } from '@/utils/stats'
import { DEMO_PASSWORD, seedUsers } from './data'
import { db, saveDb } from './db'

const base = import.meta.env.VITE_API_URL
const url = (path: string) => `${base}${path}`
const wait = () => delay(Number(import.meta.env.VITE_MOCK_DELAY ?? 0))

const ok = <T>(data: T, status = 200) => HttpResponse.json({ data }, { status })
const fail = (status: number, code: string, message: string) =>
  HttpResponse.json({ error: { code, message } }, { status })

const forbidden = () => fail(403, 'FORBIDDEN', 'Энэ үйлдлийг хийх эрхгүй байна.')
const invalid = (message: string) => fail(422, 'VALIDATION_ERROR', message)

const currentUser = (request: Request): User | undefined => {
  const id = request.headers.get('Authorization')?.replace('Bearer mock-token-', '')
  return seedUsers.find((u) => u.id === id)
}

type Params = Record<string, string | readonly string[] | undefined>
interface Context {
  request: Request
  params: Params
  user: User
}

/** Нэвтрэлт шалгах нийтлэг wrapper */
const withAuth =
  (resolve: (ctx: Context) => Response | Promise<Response>) =>
  async ({ request, params }: { request: Request; params: Params }) => {
    await wait()
    const user = currentUser(request)
    if (!user) return fail(401, 'UNAUTHORIZED', 'Нэвтрэх шаардлагатай.')
    return resolve({ request, params, user })
  }

/** Хүсэлт олдох, харах эрхтэй эсэхийг шалгах wrapper */
const withTicket = (resolve: (ctx: Context & { ticket: Ticket }) => Response | Promise<Response>) =>
  withAuth((ctx) => {
    const ticket = db.tickets.find((t) => t.id === ctx.params.id)
    if (!ticket) return fail(404, 'NOT_FOUND', 'Хүсэлт олдсонгүй.')
    if (!canViewTicket(ctx.user, ticket)) return forbidden()
    return resolve({ ...ctx, ticket })
  })

const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`

const log = (ticket: Ticket, user: User, action: string) => {
  const now = new Date().toISOString()
  ticket.updatedAt = now
  db.history.push({ id: uid(), ticketId: ticket.id, actorId: user.id, action, createdAt: now })
}

const validateInput = (input: Partial<TicketInput>) => {
  if (!input.title || input.title.trim().length < 5) return 'Гарчиг дор хаяж 5 тэмдэгт байна.'
  if (!input.description || input.description.trim().length < 10)
    return 'Тайлбар дор хаяж 10 тэмдэгт байна.'
  if (!input.category || !(input.category in CATEGORY_LABEL)) return 'Ангилал буруу байна.'
  if (!input.priority || !(input.priority in PRIORITY_META)) return 'Эрэмбэ буруу байна.'
  return null
}

const visibleTickets = (user: User) => db.tickets.filter((t) => canViewTicket(user, t))

export const handlers = [
  http.post(url('/auth/login'), async ({ request }) => {
    await wait()
    const { email, password } = (await request.json()) as { email: string; password: string }
    const user = seedUsers.find((u) => u.email === email.toLowerCase())
    if (!user || password !== DEMO_PASSWORD) {
      return fail(401, 'INVALID_CREDENTIALS', 'И-мэйл эсвэл нууц үг буруу байна.')
    }
    return ok({ token: `mock-token-${user.id}`, user })
  }),

  http.get(
    url('/auth/me'),
    withAuth(({ user }) => ok(user)),
  ),

  // Бүх нэвтэрсэн хэрэглэгч нэр харуулахад ашиглана. Employee-д и-мэйл, нэгжийг нууна.
  http.get(
    url('/users'),
    withAuth(({ user }) =>
      ok(
        user.role === 'EMPLOYEE'
          ? seedUsers.map((u) => ({ ...u, email: '', department: '' }))
          : seedUsers,
      ),
    ),
  ),

  http.get(
    url('/dashboard'),
    withAuth(({ user }) => ok(buildDashboardStats(visibleTickets(user)))),
  ),

  http.get(
    url('/tickets'),
    withAuth(({ request, user }) => {
      const q = new URL(request.url).searchParams
      const search = q.get('search')?.trim().toLowerCase()
      const page = Math.max(1, Number(q.get('page')) || 1)
      const pageSize = Math.min(100, Math.max(1, Number(q.get('pageSize')) || PAGE_SIZE))

      const filtered = visibleTickets(user)
        .filter((t) => !search || `${t.ticketNumber} ${t.title}`.toLowerCase().includes(search))
        .filter((t) => !q.get('status') || t.status === q.get('status'))
        .filter((t) => !q.get('priority') || t.priority === q.get('priority'))
        .filter((t) => !q.get('category') || t.category === q.get('category'))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))

      return HttpResponse.json({
        data: filtered.slice((page - 1) * pageSize, page * pageSize),
        meta: { page, pageSize, total: filtered.length },
      })
    }),
  ),

  http.post(
    url('/tickets'),
    withAuth(async ({ request, user }) => {
      if (!canCreateTicket(user)) return forbidden()
      const input = (await request.json()) as TicketInput
      const error = validateInput(input)
      if (error) return invalid(error)

      const next = db.tickets.length + 1
      const now = new Date().toISOString()
      const ticket: Ticket = {
        id: uid(),
        ticketNumber: `IT-${String(next).padStart(4, '0')}`,
        title: input.title.trim(),
        description: input.description.trim(),
        category: input.category,
        priority: input.priority,
        status: 'OPEN',
        createdBy: user.id,
        assignedTo: null,
        createdAt: now,
        updatedAt: now,
      }
      db.tickets.push(ticket)
      log(ticket, user, 'Хүсэлт үүсгэсэн')
      saveDb()
      return ok(ticket, 201)
    }),
  ),

  http.get(
    url('/tickets/:id'),
    withTicket(({ ticket }) => ok(ticket)),
  ),

  http.patch(
    url('/tickets/:id'),
    withTicket(async ({ request, user, ticket }) => {
      if (!canEditTicket(user, ticket)) return forbidden()
      const input = (await request.json()) as TicketInput
      const error = validateInput(input)
      if (error) return invalid(error)
      const { title, description, category, priority } = input
      Object.assign(ticket, {
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
      })
      log(ticket, user, 'Хүсэлтийг зассан')
      saveDb()
      return ok(ticket)
    }),
  ),

  http.patch(
    url('/tickets/:id/status'),
    withTicket(async ({ request, user, ticket }) => {
      const { status } = (await request.json()) as { status: Status }
      if (allowedTransitions(user, ticket).length === 0) return forbidden()
      if (!allowedTransitions(user, ticket).includes(status)) {
        return fail(409, 'INVALID_TRANSITION', 'Төлөвийг ингэж шилжүүлэх боломжгүй.')
      }
      const from = STATUS_META[ticket.status].label
      ticket.status = status
      // Эзэнгүй хүсэлтийг ажиллаж эхэлсэн IT ажилтанд автоматаар хуваарилна
      if (status === 'IN_PROGRESS' && !ticket.assignedTo && user.role === 'IT_SUPPORT') {
        ticket.assignedTo = user.id
      }
      log(ticket, user, `Төлөв: ${from} → ${STATUS_META[status].label}`)
      saveDb()
      return ok(ticket)
    }),
  ),

  http.patch(
    url('/tickets/:id/assign'),
    withTicket(async ({ request, user, ticket }) => {
      if (!canAssignTicket(user, ticket)) return forbidden()
      const { assignedTo } = (await request.json()) as { assignedTo: string | null }
      const assignee = seedUsers.find((u) => u.id === assignedTo && u.role === 'IT_SUPPORT')
      if (assignedTo && !assignee) return invalid('Зөвхөн IT ажилтанд хуваарилна.')
      ticket.assignedTo = assignee?.id ?? null
      log(ticket, user, assignee ? `${assignee.name}-д хуваарилсан` : 'Хуваарилалтыг цуцалсан')
      saveDb()
      return ok(ticket)
    }),
  ),

  http.get(
    url('/tickets/:id/comments'),
    withTicket(({ ticket }) => ok(db.comments.filter((c) => c.ticketId === ticket.id))),
  ),

  http.post(
    url('/tickets/:id/comments'),
    withTicket(async ({ request, user, ticket }) => {
      if (!canComment(user, ticket)) return forbidden()
      const { body } = (await request.json()) as { body: string }
      if (!body?.trim()) return invalid('Сэтгэгдэл хоосон байна.')
      const comment = {
        id: uid(),
        ticketId: ticket.id,
        authorId: user.id,
        body: body.trim(),
        createdAt: new Date().toISOString(),
      }
      db.comments.push(comment)
      log(ticket, user, 'Сэтгэгдэл нэмсэн')
      saveDb()
      return ok(comment, 201)
    }),
  ),

  http.get(
    url('/tickets/:id/history'),
    withTicket(({ ticket }) => ok(db.history.filter((h) => h.ticketId === ticket.id))),
  ),
]

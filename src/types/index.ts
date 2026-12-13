export type Role = 'EMPLOYEE' | 'IT_SUPPORT' | 'ADMIN'
export type Category = 'HARDWARE' | 'SOFTWARE' | 'NETWORK' | 'ACCESS' | 'OTHER'
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
export type Status = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  department: string
}

export interface Ticket {
  id: string
  ticketNumber: string
  title: string
  description: string
  category: Category
  priority: Priority
  status: Status
  createdBy: string
  assignedTo: string | null
  createdAt: string
  updatedAt: string
}

export interface TicketComment {
  id: string
  ticketId: string
  authorId: string
  body: string
  createdAt: string
}

export interface HistoryEntry {
  id: string
  ticketId: string
  actorId: string
  action: string
  createdAt: string
}

export interface TicketInput {
  title: string
  description: string
  category: Category
  priority: Priority
}

export interface TicketQuery {
  page?: number
  pageSize?: number
  search?: string
  status?: Status
  priority?: Priority
  category?: Category
}

/** API-ийн нэг мөр / объект буцаах хариу */
export interface ApiResponse<T> {
  data: T
}

/** API-ийн хуудаслагдсан жагсаалтын хариу */
export interface PaginatedResponse<T> {
  data: T[]
  meta: { page: number; pageSize: number; total: number }
}

export interface ApiErrorBody {
  error: { code: string; message: string }
}

export interface LoginResult {
  token: string
  user: User
}

export interface DashboardStats {
  total: number
  byStatus: Record<Status, number>
  byCategory: Record<Category, number>
  recent: Ticket[]
}

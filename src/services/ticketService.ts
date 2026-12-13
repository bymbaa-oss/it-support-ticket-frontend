import type {
  ApiResponse,
  HistoryEntry,
  PaginatedResponse,
  Status,
  Ticket,
  TicketComment,
  TicketInput,
  TicketQuery,
} from '@/types'
import { apiClient } from './apiClient'

const unwrap = <T>(res: { data: ApiResponse<T> }) => res.data.data

export const ticketService = {
  list: async (query: TicketQuery) =>
    (await apiClient.get<PaginatedResponse<Ticket>>('/tickets', { params: query })).data,
  get: (id: string) => apiClient.get<ApiResponse<Ticket>>(`/tickets/${id}`).then(unwrap),
  create: (input: TicketInput) =>
    apiClient.post<ApiResponse<Ticket>>('/tickets', input).then(unwrap),
  update: (id: string, input: TicketInput) =>
    apiClient.patch<ApiResponse<Ticket>>(`/tickets/${id}`, input).then(unwrap),
  changeStatus: (id: string, status: Status) =>
    apiClient.patch<ApiResponse<Ticket>>(`/tickets/${id}/status`, { status }).then(unwrap),
  assign: (id: string, assignedTo: string | null) =>
    apiClient.patch<ApiResponse<Ticket>>(`/tickets/${id}/assign`, { assignedTo }).then(unwrap),
  comments: (id: string) =>
    apiClient.get<ApiResponse<TicketComment[]>>(`/tickets/${id}/comments`).then(unwrap),
  addComment: (id: string, body: string) =>
    apiClient.post<ApiResponse<TicketComment>>(`/tickets/${id}/comments`, { body }).then(unwrap),
  history: (id: string) =>
    apiClient.get<ApiResponse<HistoryEntry[]>>(`/tickets/${id}/history`).then(unwrap),
}

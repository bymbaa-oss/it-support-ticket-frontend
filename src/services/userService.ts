import type { ApiResponse, DashboardStats, User } from '@/types'
import { apiClient } from './apiClient'

export const userService = {
  list: async () => (await apiClient.get<ApiResponse<User[]>>('/users')).data.data,
}

export const dashboardService = {
  stats: async () => (await apiClient.get<ApiResponse<DashboardStats>>('/dashboard')).data.data,
}

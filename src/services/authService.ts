import type { ApiResponse, LoginResult, User } from '@/types'
import { apiClient } from './apiClient'

export const authService = {
  login: async (email: string, password: string) =>
    (await apiClient.post<ApiResponse<LoginResult>>('/auth/login', { email, password })).data.data,
  me: async () => (await apiClient.get<ApiResponse<User>>('/auth/me')).data.data,
}

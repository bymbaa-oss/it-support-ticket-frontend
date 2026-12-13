import axios, { AxiosError } from 'axios'
import { useAuthStore } from '@/app/store/authStore'
import type { ApiErrorBody } from '@/types'

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  adapter: 'fetch',
})

apiClient.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

/** Бүх алдааг нэг хэлбэрт (ApiError) хөрвүүлнэ */
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorBody>) => {
    const status = error.response?.status ?? 0
    const body = error.response?.data?.error
    const isLogin = error.config?.url === '/auth/login'
    if (status === 401 && !isLogin) useAuthStore.getState().expireSession()
    return Promise.reject(
      new ApiError(
        body?.message ?? 'Сервертэй холбогдож чадсангүй. Дахин оролдоно уу.',
        status,
        body?.code ?? 'NETWORK_ERROR',
      ),
    )
  },
)

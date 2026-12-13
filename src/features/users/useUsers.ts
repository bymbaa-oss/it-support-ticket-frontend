import { useCallback } from 'react'
import { useAsync } from '@/hooks/useAsync'
import { userService } from '@/services/userService'

export function useUsers() {
  const result = useAsync(useCallback(() => userService.list(), []))
  const nameOf = (id: string | null) => result.data?.find((u) => u.id === id)?.name ?? '—'
  return { ...result, nameOf }
}

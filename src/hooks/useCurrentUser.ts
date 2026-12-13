import { useAuthStore } from '@/app/store/authStore'

/** Зөвхөн ProtectedRoute доторх компонентод ашиглана */
export function useCurrentUser() {
  const user = useAuthStore((s) => s.user)
  if (!user) throw new Error('Нэвтрээгүй байхад useCurrentUser дуудагдлаа')
  return user
}

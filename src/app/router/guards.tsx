import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/app/store/authStore'
import type { Role } from '@/types'

export function ProtectedRoute() {
  const user = useAuthStore((s) => s.user)
  const signedOut = useAuthStore((s) => s.signedOut)
  const location = useLocation()
  if (!user) {
    const state = signedOut ? undefined : { from: location.pathname }
    return <Navigate to="/login" replace state={state} />
  }
  return <Outlet />
}

export function RoleRoute({ roles }: { roles: Role[] }) {
  const user = useAuthStore((s) => s.user)
  if (!user || !roles.includes(user.role)) return <Navigate to="/403" replace />
  return <Outlet />
}

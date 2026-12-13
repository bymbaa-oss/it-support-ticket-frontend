import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { DashboardPage } from '@/pages/DashboardPage'
import { ForbiddenPage, NotFoundPage } from '@/pages/ErrorPages'
import { LoginPage } from '@/pages/LoginPage'
import { TicketCreatePage } from '@/pages/TicketCreatePage'
import { TicketDetailPage } from '@/pages/TicketDetailPage'
import { TicketListPage } from '@/pages/TicketListPage'
import { UsersPage } from '@/pages/UsersPage'
import { ProtectedRoute, RoleRoute } from './guards'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="tickets" element={<TicketListPage />} />
          <Route element={<RoleRoute roles={['EMPLOYEE']} />}>
            <Route path="tickets/new" element={<TicketCreatePage />} />
          </Route>
          <Route path="tickets/:id" element={<TicketDetailPage />} />
          <Route element={<RoleRoute roles={['ADMIN']} />}>
            <Route path="users" element={<UsersPage />} />
          </Route>
          <Route path="403" element={<ForbiddenPage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

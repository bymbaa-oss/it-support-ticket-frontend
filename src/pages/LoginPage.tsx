import { Card, Flex, Typography } from 'antd'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/app/store/authStore'
import { LoginForm } from '@/features/auth/LoginForm'

export function LoginPage() {
  const user = useAuthStore((s) => s.user)
  const from = (useLocation().state as { from?: string } | null)?.from
  if (user) return <Navigate to={from ?? '/dashboard'} replace />

  return (
    <Flex justify="center" align="center" style={{ minHeight: '100vh', padding: 16 }}>
      <Card style={{ width: 380, maxWidth: '100%' }}>
        <Typography.Title level={3}>IT Support Ticket System</Typography.Title>
        <LoginForm />
        {import.meta.env.VITE_ENABLE_MOCK === 'true' && (
          <Typography.Paragraph type="secondary" style={{ marginTop: 16, marginBottom: 0 }}>
            Туршилтын бүртгэл: employee@demo.mn, support@demo.mn, admin@demo.mn
            <br />
            Нууц үг: demo1234
          </Typography.Paragraph>
        )}
      </Card>
    </Flex>
  )
}

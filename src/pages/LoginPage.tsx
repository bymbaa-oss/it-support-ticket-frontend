import { Card, Flex, Typography } from 'antd'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/app/store/authStore'
import { BrandMark } from '@/components/BrandMark'
import { LoginForm } from '@/features/auth/LoginForm'

export function LoginPage() {
  const user = useAuthStore((s) => s.user)
  const from = (useLocation().state as { from?: string } | null)?.from
  if (user) return <Navigate to={from ?? '/dashboard'} replace />

  return (
    <Flex
      vertical
      justify="center"
      align="center"
      gap={20}
      className="login-bg"
      style={{ minHeight: '100vh', padding: 16 }}
    >
      <BrandMark />
      <Typography.Title level={2} style={{ margin: 0, letterSpacing: -0.5 }}>
        IT Support Ticket System
      </Typography.Title>
      <Card style={{ width: 440, maxWidth: '100%' }}>
        <Typography.Title level={4} style={{ margin: '0 0 16px' }}>Нэвтрэх</Typography.Title>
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

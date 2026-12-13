import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button, Form, Input } from 'antd'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '@/app/store/authStore'
import { FormField } from '@/components/FormField'
import { authService } from '@/services/authService'
import { loginSchema, type LoginValues } from './loginSchema'

export function LoginForm() {
  const setSession = useAuthStore((s) => s.setSession)
  const [error, setError] = useState<string>()
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const submit = handleSubmit(async ({ email, password }) => {
    setError(undefined)
    try {
      setSession(await authService.login(email, password))
    } catch (e) {
      setError((e as Error).message)
    }
  })

  return (
    <Form layout="vertical" component="div">
      <form onSubmit={submit} noValidate>
        {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} />}
        <FormField
          control={control}
          name="email"
          label="И-мэйл"
          render={(field) => <Input {...field} type="email" autoComplete="username" />}
        />
        <FormField
          control={control}
          name="password"
          label="Нууц үг"
          render={(field) => <Input.Password {...field} autoComplete="current-password" />}
        />
        <Button type="primary" htmlType="submit" block loading={isSubmitting}>
          Нэвтрэх
        </Button>
      </form>
    </Form>
  )
}

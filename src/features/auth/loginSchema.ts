import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().min(1, 'И-мэйлээ оруулна уу').pipe(z.email('И-мэйл хаяг буруу байна')),
  password: z.string().min(8, 'Нууц үг дор хаяж 8 тэмдэгт байна'),
})

export type LoginValues = z.infer<typeof loginSchema>

import { z } from 'zod'

export const ticketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, 'Гарчиг дор хаяж 5 тэмдэгт байна')
    .max(120, 'Гарчиг 120 тэмдэгтээс хэтрэхгүй'),
  description: z
    .string()
    .trim()
    .min(10, 'Тайлбар дор хаяж 10 тэмдэгт байна')
    .max(2000, 'Тайлбар 2000 тэмдэгтээс хэтрэхгүй'),
  category: z.enum(['HARDWARE', 'SOFTWARE', 'NETWORK', 'ACCESS', 'OTHER'], {
    error: 'Ангилал сонгоно уу',
  }),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], {
    error: 'Эрэмбэ сонгоно уу',
  }),
})

import type { Category, Priority, Role, Status } from '@/types'

export const STATUS_META: Record<Status, { label: string; color: string }> = {
  OPEN: { label: 'Шинэ', color: 'blue' },
  IN_PROGRESS: { label: 'Шийдвэрлэж буй', color: 'gold' },
  RESOLVED: { label: 'Шийдвэрлэсэн', color: 'green' },
  CLOSED: { label: 'Хаасан', color: 'default' },
}

export const PRIORITY_META: Record<Priority, { label: string; color: string }> = {
  LOW: { label: 'Бага', color: 'default' },
  MEDIUM: { label: 'Дунд', color: 'blue' },
  HIGH: { label: 'Өндөр', color: 'orange' },
  CRITICAL: { label: 'Яаралтай', color: 'red' },
}

export const CATEGORY_LABEL: Record<Category, string> = {
  HARDWARE: 'Техник хангамж',
  SOFTWARE: 'Програм хангамж',
  NETWORK: 'Сүлжээ',
  ACCESS: 'Хандах эрх',
  OTHER: 'Бусад',
}

export const ROLE_LABEL: Record<Role, string> = {
  EMPLOYEE: 'Ажилтан',
  IT_SUPPORT: 'IT ажилтан',
  ADMIN: 'Админ',
}

export const toOptions = <K extends string>(map: Record<K, string | { label: string }>) =>
  (Object.keys(map) as K[]).map((value) => {
    const item = map[value]
    return { value, label: typeof item === 'string' ? item : item.label }
  })

export const PAGE_SIZE = 8

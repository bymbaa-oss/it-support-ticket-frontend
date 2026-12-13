import type { Category, HistoryEntry, Priority, Status, Ticket, TicketComment, User } from '@/types'

/** Бүх мэдээлэл зохиомол */
export const DEMO_PASSWORD = 'demo1234'

export const seedUsers: User[] = [
  {
    id: 'u1',
    name: 'Туршилт Ажилтан',
    email: 'employee@demo.mn',
    role: 'EMPLOYEE',
    department: 'Санхүү',
  },
  {
    id: 'u2',
    name: 'Туршилт Дэмжлэг',
    email: 'support@demo.mn',
    role: 'IT_SUPPORT',
    department: 'Мэдээллийн технологи',
  },
  {
    id: 'u3',
    name: 'Туршилт Админ',
    email: 'admin@demo.mn',
    role: 'ADMIN',
    department: 'Мэдээллийн технологи',
  },
  {
    id: 'u4',
    name: 'Жишээ Нягтлан',
    email: 'employee2@demo.mn',
    role: 'EMPLOYEE',
    department: 'Нягтлан бодох',
  },
  {
    id: 'u5',
    name: 'Жишээ Инженер',
    email: 'support2@demo.mn',
    role: 'IT_SUPPORT',
    department: 'Мэдээллийн технологи',
  },
]

type Row = [string, string, Category, Priority, Status, string, string | null]

const rows: Row[] = [
  [
    'Принтер хэвлэхгүй байна',
    '2 давхрын принтер хэвлэх даалгавар авахгүй байна.',
    'HARDWARE',
    'MEDIUM',
    'OPEN',
    'u1',
    null,
  ],
  [
    'И-мэйл нэвтрэхгүй байна',
    'Нууц үг зөв боловч нэвтрэхэд алдаа заана.',
    'ACCESS',
    'HIGH',
    'IN_PROGRESS',
    'u1',
    'u2',
  ],
  [
    'Wi-Fi тасалдаж байна',
    'Хурлын өрөөнд сүлжээ байнга тасарна.',
    'NETWORK',
    'HIGH',
    'OPEN',
    'u4',
    null,
  ],
  [
    'Нягтлан бодох програм суулгах',
    'Шинэ компьютерт програм суулгаж өгнө үү.',
    'SOFTWARE',
    'LOW',
    'RESOLVED',
    'u4',
    'u5',
  ],
  [
    'Дэлгэц асахгүй байна',
    'Өглөөнөөс хойш дэлгэц харанхуй хэвээр байна.',
    'HARDWARE',
    'CRITICAL',
    'IN_PROGRESS',
    'u1',
    'u5',
  ],
  [
    'Нийтийн хавтсанд хандах эрх',
    'Санхүүгийн нийтийн хавтсанд унших эрх хэрэгтэй.',
    'ACCESS',
    'MEDIUM',
    'CLOSED',
    'u1',
    'u2',
  ],
  [
    'Компьютер удаан ажиллаж байна',
    'Програм нээхэд хэдэн минут болж байна.',
    'HARDWARE',
    'MEDIUM',
    'RESOLVED',
    'u1',
    'u2',
  ],
  [
    'VPN холбогдохгүй байна',
    'Гэрээс ажиллахад VPN алдаа өгч байна.',
    'NETWORK',
    'HIGH',
    'OPEN',
    'u4',
    null,
  ],
  [
    'Антивирус шинэчлэх',
    'Антивирусийн лицензийн хугацаа дууссан гэж гарч байна.',
    'SOFTWARE',
    'MEDIUM',
    'IN_PROGRESS',
    'u4',
    'u2',
  ],
  [
    'Шинэ гар хэрэгтэй',
    'Гарын зарим товч ажиллахгүй байна.',
    'HARDWARE',
    'LOW',
    'CLOSED',
    'u4',
    'u5',
  ],
  [
    'Проектор холбох',
    'Сургалтын өрөөний проектор зураг гаргахгүй байна.',
    'OTHER',
    'MEDIUM',
    'OPEN',
    'u1',
    null,
  ],
  [
    'Системийн нууц үг сэргээх',
    'Дотоод системийн нууц үгээ мартсан.',
    'ACCESS',
    'HIGH',
    'RESOLVED',
    'u4',
    'u2',
  ],
]

const BASE = Date.UTC(2026, 10, 16, 1, 0, 0)
const HOUR = 3600_000

export const seedTickets: Ticket[] = rows.map(
  ([title, description, category, priority, status, createdBy, assignedTo], i) => {
    const createdAt = new Date(BASE + i * 26 * HOUR).toISOString()
    return {
      id: `t${i + 1}`,
      ticketNumber: `IT-${String(i + 1).padStart(4, '0')}`,
      title,
      description,
      category,
      priority,
      status,
      createdBy,
      assignedTo,
      createdAt,
      updatedAt: createdAt,
    }
  },
)

export const seedComments: TicketComment[] = [
  {
    id: 'c1',
    ticketId: 't2',
    authorId: 'u2',
    body: 'Шалгаж байна. Таны бүртгэл түр түгжигдсэн байна.',
    createdAt: seedTickets[1].createdAt,
  },
]

export const seedHistory: HistoryEntry[] = seedTickets.map((t) => ({
  id: `h-${t.id}`,
  ticketId: t.id,
  actorId: t.createdBy,
  action: 'Хүсэлт үүсгэсэн',
  createdAt: t.createdAt,
}))

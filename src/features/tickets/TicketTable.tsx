import { Table, type TableProps } from 'antd'
import { Link } from 'react-router-dom'
import { PriorityTag, StatusTag } from '@/components/Tags'
import { CATEGORY_LABEL } from '@/constants'
import type { Ticket } from '@/types'
import { formatDateTime } from '@/utils/format'

interface Props {
  tickets: Ticket[]
  pagination?: TableProps<Ticket>['pagination']
}

const columns: TableProps<Ticket>['columns'] = [
  { title: 'Дугаар', dataIndex: 'ticketNumber', width: 100 },
  {
    title: 'Гарчиг',
    dataIndex: 'title',
    render: (title: string, t) => <Link to={`/tickets/${t.id}`}>{title}</Link>,
  },
  { title: 'Ангилал', dataIndex: 'category', render: (c: Ticket['category']) => CATEGORY_LABEL[c] },
  { title: 'Эрэмбэ', dataIndex: 'priority', render: (p) => <PriorityTag priority={p} /> },
  { title: 'Төлөв', dataIndex: 'status', render: (s) => <StatusTag status={s} /> },
  { title: 'Үүсгэсэн', dataIndex: 'createdAt', render: formatDateTime },
]

export const TicketTable = ({ tickets, pagination = false }: Props) => (
  <Table
    rowKey="id"
    columns={columns}
    dataSource={tickets}
    pagination={pagination}
    scroll={{ x: 760 }}
  />
)

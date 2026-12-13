import { Button, Card, Flex, Popconfirm, Select, Typography } from 'antd'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import type { Status, Ticket, User } from '@/types'
import { allowedTransitions, canAssignTicket } from '@/utils/permissions'

interface Props {
  ticket: Ticket
  users: User[]
  busy: boolean
  onStatus: (status: Status) => void
  onAssign: (userId: string | null) => void
}

const actionLabel = (from: Status, to: Status) => {
  if (to === 'RESOLVED') return 'Шийдвэрлэсэн болгох'
  if (to === 'CLOSED') return 'Хаах'
  return from === 'RESOLVED' ? 'Дахин нээх' : 'Хүлээн авч эхлэх'
}

export function TicketActions({ ticket, users, busy, onStatus, onAssign }: Props) {
  const user = useCurrentUser()
  const transitions = allowedTransitions(user, ticket)
  const assignable = canAssignTicket(user, ticket)
  if (!assignable && transitions.length === 0) return null

  return (
    <Card title="Үйлдэл">
      <Flex vertical gap={12}>
        {assignable && (
          <div>
            <Typography.Text type="secondary">Хариуцах IT ажилтан</Typography.Text>
            <Select
              aria-label="Хариуцах IT ажилтан"
              style={{ width: '100%' }}
              placeholder="Хуваарилаагүй"
              allowClear
              disabled={busy}
              value={ticket.assignedTo ?? undefined}
              onChange={(value) => onAssign(value ?? null)}
              options={users
                .filter((u) => u.role === 'IT_SUPPORT')
                .map((u) => ({ value: u.id, label: u.name }))}
            />
          </div>
        )}
        {transitions.map((status) =>
          status === 'CLOSED' ? (
            <Popconfirm
              key={status}
              title="Хүсэлтийг хаах уу? Дахин нээх боломжгүй."
              okText="Хаах"
              cancelText="Болих"
              onConfirm={() => onStatus(status)}
            >
              <Button disabled={busy}>{actionLabel(ticket.status, status)}</Button>
            </Popconfirm>
          ) : (
            <Button key={status} type="primary" disabled={busy} onClick={() => onStatus(status)}>
              {actionLabel(ticket.status, status)}
            </Button>
          ),
        )}
      </Flex>
    </Card>
  )
}

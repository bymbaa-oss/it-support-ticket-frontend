import { Button, Card, Col, Descriptions, Flex, Modal, Row, Typography } from 'antd'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { DataState } from '@/components/DataState'
import { PageHeader } from '@/components/PageHeader'
import { PriorityTag, StatusTag } from '@/components/Tags'
import { CATEGORY_LABEL } from '@/constants'
import { TicketActions } from '@/features/tickets/TicketActions'
import { TicketActivity } from '@/features/tickets/TicketActivity'
import { TicketForm } from '@/features/tickets/TicketForm'
import { useTicketDetail } from '@/features/tickets/useTicketDetail'
import { useUsers } from '@/features/users/useUsers'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import { ApiError } from '@/services/apiClient'
import { ticketService } from '@/services/ticketService'
import type { TicketInput } from '@/types'
import { formatDateTime } from '@/utils/format'
import { canComment, canEditTicket } from '@/utils/permissions'
import { ForbiddenPage, NotFoundPage } from './ErrorPages'

export function TicketDetailPage() {
  const { id = '' } = useParams()
  const user = useCurrentUser()
  const users = useUsers()
  const { data, loading, error, reload, busy, run } = useTicketDetail(id)
  const [editing, setEditing] = useState(false)

  if (error instanceof ApiError && error.status === 403) return <ForbiddenPage />
  if (error instanceof ApiError && error.status === 404) return <NotFoundPage />

  const ticket = data?.ticket

  const save = async (values: TicketInput) => {
    if (await run(() => ticketService.update(id, values), 'Хадгаллаа')) setEditing(false)
  }

  return (
    <>
      <PageHeader
        title={ticket ? `${ticket.ticketNumber} · ${ticket.title}` : 'Хүсэлт'}
        extra={
          <Flex gap={8}>
            <Link to="/tickets">
              <Button>Жагсаалт руу</Button>
            </Link>
            {ticket && canEditTicket(user, ticket) && (
              <Button onClick={() => setEditing(true)}>Засах</Button>
            )}
          </Flex>
        }
      />
      {/* Дахин татах үед хуудсыг анивчуулахгүйн тулд зөвхөн эхний удаа skeleton харуулна */}
      <DataState loading={loading && !data} error={error} onRetry={reload}>
        {data && ticket && (
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={16}>
              <Flex vertical gap={16}>
                <Card>
                  <Typography.Paragraph style={{ whiteSpace: 'pre-wrap' }}>
                    {ticket.description}
                  </Typography.Paragraph>
                  <Descriptions
                    column={{ xs: 1, sm: 2 }}
                    items={[
                      { label: 'Төлөв', children: <StatusTag status={ticket.status} /> },
                      { label: 'Эрэмбэ', children: <PriorityTag priority={ticket.priority} /> },
                      { label: 'Ангилал', children: CATEGORY_LABEL[ticket.category] },
                      { label: 'Хариуцагч', children: users.nameOf(ticket.assignedTo) },
                      { label: 'Үүсгэсэн', children: users.nameOf(ticket.createdBy) },
                      { label: 'Үүсгэсэн огноо', children: formatDateTime(ticket.createdAt) },
                      { label: 'Шинэчилсэн', children: formatDateTime(ticket.updatedAt) },
                    ].map((item) => ({ key: item.label, ...item }))}
                  />
                </Card>
                <TicketActivity
                  comments={data.comments}
                  history={data.history}
                  nameOf={users.nameOf}
                  canAdd={canComment(user, ticket)}
                  busy={busy}
                  onAdd={(body) =>
                    run(() => ticketService.addComment(id, body), 'Сэтгэгдэл нэмлээ')
                  }
                />
              </Flex>
            </Col>
            <Col xs={24} lg={8}>
              <TicketActions
                ticket={ticket}
                users={users.data ?? []}
                busy={busy}
                onStatus={(status) =>
                  run(() => ticketService.changeStatus(id, status), 'Төлөв өөрчлөгдлөө')
                }
                onAssign={(userId) =>
                  run(() => ticketService.assign(id, userId), 'Хуваарилалт шинэчлэгдлээ')
                }
              />
            </Col>
          </Row>
        )}
      </DataState>
      <Modal
        title="Хүсэлт засах"
        open={editing}
        onCancel={() => setEditing(false)}
        footer={null}
        destroyOnHidden
      >
        {ticket && (
          <TicketForm
            initial={ticket}
            submitText="Хадгалах"
            onSubmit={save}
            onCancel={() => setEditing(false)}
          />
        )}
      </Modal>
    </>
  )
}

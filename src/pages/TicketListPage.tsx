import { PlusOutlined } from '@ant-design/icons'
import { Button, Card } from 'antd'
import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { DataState } from '@/components/DataState'
import { PageHeader } from '@/components/PageHeader'
import { TicketFilters } from '@/features/tickets/TicketFilters'
import { TicketTable } from '@/features/tickets/TicketTable'
import { useTicketQuery } from '@/features/tickets/useTicketQuery'
import { useAsync } from '@/hooks/useAsync'
import { useCurrentUser } from '@/hooks/useCurrentUser'
import { ticketService } from '@/services/ticketService'
import { canCreateTicket } from '@/utils/permissions'

export function TicketListPage() {
  const user = useCurrentUser()
  const { query, update } = useTicketQuery()
  const { data, loading, error, reload } = useAsync(
    useCallback(() => ticketService.list(query), [query]),
  )

  return (
    <>
      <PageHeader
        title={user.role === 'EMPLOYEE' ? 'Миний хүсэлтүүд' : 'Бүх хүсэлт'}
        extra={
          canCreateTicket(user) && (
            <Link to="/tickets/new">
              <Button type="primary" icon={<PlusOutlined />}>
                Шинэ хүсэлт
              </Button>
            </Link>
          )
        }
      />
      <Card>
        <TicketFilters query={query} onChange={update} />
        <DataState
          loading={loading}
          error={error}
          isEmpty={data?.meta.total === 0}
          emptyText="Хүсэлт олдсонгүй"
          onRetry={reload}
        >
          {data && (
            <TicketTable
              tickets={data.data}
              pagination={{
                current: data.meta.page,
                pageSize: data.meta.pageSize,
                total: data.meta.total,
                showSizeChanger: false,
                onChange: (page) => update({ page }),
              }}
            />
          )}
        </DataState>
      </Card>
    </>
  )
}

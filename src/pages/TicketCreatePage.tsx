import { App, Card } from 'antd'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/PageHeader'
import { TicketForm } from '@/features/tickets/TicketForm'
import { ticketService } from '@/services/ticketService'
import type { TicketInput } from '@/types'

export function TicketCreatePage() {
  const navigate = useNavigate()
  const { message } = App.useApp()

  const create = async (values: TicketInput) => {
    try {
      const ticket = await ticketService.create(values)
      message.success(`${ticket.ticketNumber} хүсэлт үүслээ`)
      navigate(`/tickets/${ticket.id}`)
    } catch (e) {
      message.error((e as Error).message)
    }
  }

  return (
    <>
      <PageHeader title="Шинэ хүсэлт" />
      <Card style={{ maxWidth: 720 }}>
        <TicketForm submitText="Илгээх" onSubmit={create} onCancel={() => navigate('/tickets')} />
      </Card>
    </>
  )
}

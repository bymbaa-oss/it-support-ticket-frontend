import { Card, Col, Flex, Progress, Row, Statistic, Typography } from 'antd'
import { CATEGORY_LABEL, STATUS_META } from '@/constants'
import { TicketTable } from '@/features/tickets/TicketTable'
import type { Category, DashboardStats } from '@/types'

export function DashboardStatsView({ stats }: { stats: DashboardStats }) {
  const cards = [
    { title: 'Нийт хүсэлт', value: stats.total },
    { title: STATUS_META.OPEN.label, value: stats.byStatus.OPEN },
    { title: STATUS_META.IN_PROGRESS.label, value: stats.byStatus.IN_PROGRESS },
    { title: STATUS_META.RESOLVED.label, value: stats.byStatus.RESOLVED },
    { title: STATUS_META.CLOSED.label, value: stats.byStatus.CLOSED },
  ]

  return (
    <Flex vertical gap={16}>
      <Row gutter={[16, 16]}>
        {cards.map((card) => (
          <Col key={card.title} xs={12} md={8} xl={4}>
            <Card style={{ height: '100%' }}>
              <Statistic {...card} />
            </Card>
          </Col>
        ))}
      </Row>
      <Card title="Ангиллаар">
        {(Object.keys(CATEGORY_LABEL) as Category[]).map((category) => (
          <div key={category}>
            <Flex justify="space-between">
              <Typography.Text>{CATEGORY_LABEL[category]}</Typography.Text>
              <Typography.Text strong>{stats.byCategory[category]}</Typography.Text>
            </Flex>
            <Progress
              aria-label={CATEGORY_LABEL[category]}
              percent={stats.total ? (stats.byCategory[category] / stats.total) * 100 : 0}
              showInfo={false}
            />
          </div>
        ))}
      </Card>
      <Card title="Сүүлийн хүсэлтүүд">
        <TicketTable tickets={stats.recent} />
      </Card>
    </Flex>
  )
}

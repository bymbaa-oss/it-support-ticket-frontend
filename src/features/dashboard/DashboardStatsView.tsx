import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  FieldTimeOutlined,
  InboxOutlined,
  ProfileOutlined,
} from '@ant-design/icons'
import { Card, Col, Flex, Row, Typography } from 'antd'
import type { ReactNode } from 'react'
import { CATEGORY_LABEL, STATUS_META } from '@/constants'
import { TicketTable } from '@/features/tickets/TicketTable'
import type { Category, DashboardStats } from '@/types'

type StatCardProps = { title: string; value: number; total: number; color: string; icon: ReactNode }

function StatCard({ title, value, total, color, icon }: StatCardProps) {
  const segments = Math.min(total, 12)
  const on = total ? Math.round((value / total) * segments) : 0
  return (
    <Card style={{ height: '100%' }} styles={{ body: { padding: '16px 20px' } }}>
      <Flex vertical gap={6}>
        <span className="stat-icon" style={{ background: `${color}26`, color }}>
          {icon}
        </span>
        <Typography.Text strong style={{ fontSize: 30, color: '#f5f5ff', lineHeight: 1.2 }}>
          {value}
        </Typography.Text>
        <Typography.Text type="secondary">{title}</Typography.Text>
        <div
          className="stat-segments"
          role="img"
          aria-label={`${title}: ${value} / ${total}`}
          style={{ ['--seg' as string]: color }}
        >
          {Array.from({ length: segments }, (_, i) => (
            <span key={i} className={i < on ? 'on' : undefined} />
          ))}
        </div>
      </Flex>
    </Card>
  )
}

export function DashboardStatsView({ stats }: { stats: DashboardStats }) {
  const cards = [
    { title: 'Нийт хүсэлт', value: stats.total, color: '#aba2ff', icon: <ProfileOutlined /> },
    { title: STATUS_META.OPEN.label, value: stats.byStatus.OPEN, color: '#8b9aff', icon: <InboxOutlined /> },
    { title: STATUS_META.IN_PROGRESS.label, value: stats.byStatus.IN_PROGRESS, color: '#ffbd70', icon: <FieldTimeOutlined /> },
    { title: STATUS_META.RESOLVED.label, value: stats.byStatus.RESOLVED, color: '#54e5b2', icon: <CheckCircleOutlined /> },
    { title: STATUS_META.CLOSED.label, value: stats.byStatus.CLOSED, color: '#aeb9d9', icon: <ClockCircleOutlined /> },
  ]
  const categories = Object.keys(CATEGORY_LABEL) as Category[]
  const max = Math.max(1, ...categories.map((c) => stats.byCategory[c]))

  return (
    <Flex vertical gap={18}>
      <Row gutter={[18, 18]}>
        {cards.map((card) => (
          <Col key={card.title} xs={12} md={8} xl={{ flex: '20%' }}>
            <StatCard {...card} total={stats.total} />
          </Col>
        ))}
      </Row>
      <Card title="Ангиллаар">
        <Flex vertical gap={14}>
          {categories.map((category) => (
            <Flex key={category} align="center" gap={12}>
              <Typography.Text type="secondary" style={{ width: 140, flex: 'none' }}>
                {CATEGORY_LABEL[category]}
              </Typography.Text>
              <div style={{ flex: 1 }}>
                <div
                  className="bar-track"
                  role="img"
                  aria-label={CATEGORY_LABEL[category]}
                  style={{ width: `${(stats.byCategory[category] / max) * 100}%`, minWidth: 6 }}
                />
              </div>
              <Typography.Text strong style={{ color: '#f5f5ff' }}>
                {stats.byCategory[category]}
              </Typography.Text>
            </Flex>
          ))}
        </Flex>
      </Card>
      <Card title="Сүүлийн хүсэлтүүд">
        <TicketTable tickets={stats.recent} />
      </Card>
    </Flex>
  )
}

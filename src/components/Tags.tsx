import { Tag } from 'antd'
import { PRIORITY_META, STATUS_META } from '@/constants'
import type { Priority, Status } from '@/types'

export const StatusTag = ({ status }: { status: Status }) => (
  <Tag color={STATUS_META[status].color}>{STATUS_META[status].label}</Tag>
)

export const PriorityTag = ({ priority }: { priority: Priority }) => (
  <Tag color={PRIORITY_META[priority].color}>{PRIORITY_META[priority].label}</Tag>
)

import { Tag } from 'antd'
import { PRIORITY_META, STATUS_META } from '@/constants'
import type { Priority, Status } from '@/types'

const STATUS_STYLE: Record<Status, { bg: string; border: string; color: string }> = {
  OPEN: { bg: '#2f3058', border: '#40406f', color: '#aba2ff' },
  IN_PROGRESS: { bg: '#3c3442', border: '#574749', color: '#ffbd70' },
  RESOLVED: { bg: '#223a4c', border: '#29525a', color: '#54e5b2' },
  CLOSED: { bg: '#2a2d49', border: '#3b4265', color: '#b3b8d5' },
}

const PRIORITY_DOT: Record<Priority, string> = {
  LOW: '#b3b8d5',
  MEDIUM: '#ffbd70',
  HIGH: '#ff8a5c',
  CRITICAL: '#ff6b81',
}

export const StatusTag = ({ status }: { status: Status }) => {
  const s = STATUS_STYLE[status]
  return (
    <Tag className="status-tag" style={{ background: s.bg, borderColor: s.border, color: s.color }}>
      {STATUS_META[status].label}
    </Tag>
  )
}

export const PriorityTag = ({ priority }: { priority: Priority }) => (
  <span
    className="priority-dot"
    style={{ ['--dot' as string]: PRIORITY_DOT[priority] }}
  >
    {PRIORITY_META[priority].label}
  </span>
)

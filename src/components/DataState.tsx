import { Alert, Button, Empty, Skeleton } from 'antd'
import type { ReactNode } from 'react'

interface Props {
  loading: boolean
  error?: Error
  isEmpty?: boolean
  emptyText?: string
  onRetry: () => void
  children: ReactNode
}

/** Loading, error, empty гурван төлөвийг нэг газраас харуулна */
export function DataState({ loading, error, isEmpty, emptyText, onRetry, children }: Props) {
  if (error) {
    return (
      <Alert
        type="error"
        showIcon
        message="Алдаа гарлаа"
        description={error.message}
        action={<Button onClick={onRetry}>Дахин оролдох</Button>}
      />
    )
  }
  if (loading) return <Skeleton active paragraph={{ rows: 6 }} />
  if (isEmpty) return <Empty description={emptyText ?? 'Мэдээлэл алга'} />
  return <>{children}</>
}

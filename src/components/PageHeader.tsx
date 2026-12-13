import { Flex, Typography } from 'antd'
import type { ReactNode } from 'react'

export const PageHeader = ({ title, extra }: { title: string; extra?: ReactNode }) => (
  <Flex justify="space-between" align="center" gap={12} wrap style={{ marginBottom: 16 }}>
    <Typography.Title level={3} style={{ margin: 0 }}>
      {title}
    </Typography.Title>
    {extra}
  </Flex>
)

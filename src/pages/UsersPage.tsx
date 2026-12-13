import { Card, Table, Tag } from 'antd'
import { DataState } from '@/components/DataState'
import { PageHeader } from '@/components/PageHeader'
import { ROLE_LABEL } from '@/constants'
import { useUsers } from '@/features/users/useUsers'
import type { Role } from '@/types'

export function UsersPage() {
  const { data, loading, error, reload } = useUsers()
  return (
    <>
      <PageHeader title="Хэрэглэгчид" />
      <Card>
        <DataState loading={loading} error={error} isEmpty={data?.length === 0} onRetry={reload}>
          <Table
            rowKey="id"
            dataSource={data}
            pagination={false}
            scroll={{ x: 600 }}
            columns={[
              { title: 'Нэр', dataIndex: 'name' },
              { title: 'И-мэйл', dataIndex: 'email' },
              { title: 'Нэгж', dataIndex: 'department' },
              { title: 'Эрх', dataIndex: 'role', render: (r: Role) => <Tag>{ROLE_LABEL[r]}</Tag> },
            ]}
          />
        </DataState>
      </Card>
    </>
  )
}

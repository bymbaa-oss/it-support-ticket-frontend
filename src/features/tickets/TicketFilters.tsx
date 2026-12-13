import { Flex, Input, Select } from 'antd'
import { CATEGORY_LABEL, PRIORITY_META, STATUS_META, toOptions } from '@/constants'
import type { TicketQuery } from '@/types'

interface Props {
  query: TicketQuery
  onChange: (patch: Partial<TicketQuery>) => void
}

const SELECTS = [
  { key: 'status', placeholder: 'Төлөв', options: toOptions(STATUS_META) },
  { key: 'priority', placeholder: 'Эрэмбэ', options: toOptions(PRIORITY_META) },
  { key: 'category', placeholder: 'Ангилал', options: toOptions(CATEGORY_LABEL) },
] as const

export const TicketFilters = ({ query, onChange }: Props) => (
  <Flex gap={8} wrap style={{ marginBottom: 16 }}>
    <Input.Search
      // URL өөрчлөгдөхөд хайлтын талбарыг шинэчилнэ
      key={query.search ?? ''}
      defaultValue={query.search}
      placeholder="Дугаар, гарчгаар хайх"
      allowClear
      onSearch={(search) => onChange({ search: search || undefined })}
      style={{ width: 280, maxWidth: '100%' }}
    />
    {SELECTS.map(({ key, placeholder, options }) => (
      <Select
        key={key}
        aria-label={placeholder}
        placeholder={placeholder}
        options={[...options]}
        value={query[key]}
        onChange={(value) => onChange({ [key]: value })}
        allowClear
        style={{ width: 180 }}
      />
    ))}
  </Flex>
)

import { Button, Card, Empty, Flex, Input, Tabs, Timeline, Typography } from 'antd'
import { useState } from 'react'
import type { HistoryEntry, TicketComment } from '@/types'
import { formatDateTime } from '@/utils/format'

interface Props {
  comments: TicketComment[]
  history: HistoryEntry[]
  nameOf: (id: string) => string
  canAdd: boolean
  busy: boolean
  onAdd: (body: string) => Promise<boolean>
}

export function TicketActivity({ comments, history, nameOf, canAdd, busy, onAdd }: Props) {
  const [body, setBody] = useState('')

  const submit = async () => {
    // Алдаа гарвал бичсэн текстийг хадгална
    if (await onAdd(body.trim())) setBody('')
  }

  const commentList = (
    <Flex vertical gap={12}>
      {comments.length === 0 && <Empty description="Сэтгэгдэл алга" />}
      {comments.map((c) => (
        <div key={c.id}>
          <Typography.Text strong>{nameOf(c.authorId)}</Typography.Text>{' '}
          <Typography.Text type="secondary">{formatDateTime(c.createdAt)}</Typography.Text>
          <Typography.Paragraph style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
            {c.body}
          </Typography.Paragraph>
        </div>
      ))}
      {canAdd && (
        <>
          <Input.TextArea
            aria-label="Сэтгэгдэл"
            placeholder="Сэтгэгдэл бичих"
            rows={3}
            maxLength={1000}
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          <Button type="primary" disabled={!body.trim()} loading={busy} onClick={submit}>
            Илгээх
          </Button>
        </>
      )}
    </Flex>
  )

  return (
    <Card>
      <Tabs
        items={[
          { key: 'comments', label: `Сэтгэгдэл (${comments.length})`, children: commentList },
          {
            key: 'history',
            label: 'Өөрчлөлтийн түүх',
            children: (
              <Timeline
                items={history.map((h) => ({
                  key: h.id,
                  children: (
                    <>
                      <div>{h.action}</div>
                      <Typography.Text type="secondary">
                        {nameOf(h.actorId)} · {formatDateTime(h.createdAt)}
                      </Typography.Text>
                    </>
                  ),
                }))}
              />
            ),
          },
        ]}
      />
    </Card>
  )
}

import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PAGE_SIZE } from '@/constants'
import type { TicketQuery } from '@/types'

/** Шүүлт, хуудсыг URL-д хадгална: refresh хийхэд алдагдахгүй, холбоосоор хуваалцаж болно */
export function useTicketQuery() {
  const [params, setParams] = useSearchParams()

  const query = useMemo<TicketQuery>(
    () => ({
      ...Object.fromEntries(params),
      page: Number(params.get('page')) || 1,
      pageSize: PAGE_SIZE,
    }),
    [params],
  )

  const update = (patch: Partial<TicketQuery>) => {
    const next = new URLSearchParams(params)
    // Шүүлт өөрчлөгдвөл 1-р хуудас руу буцна
    next.delete('page')
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, String(value))
      else next.delete(key)
    })
    setParams(next)
  }

  return { query, update }
}

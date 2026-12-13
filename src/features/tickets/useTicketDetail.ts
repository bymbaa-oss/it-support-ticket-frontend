import { App } from 'antd'
import { useCallback, useState } from 'react'
import { useAsync } from '@/hooks/useAsync'
import { ticketService } from '@/services/ticketService'

export function useTicketDetail(id: string) {
  const { message } = App.useApp()
  const [busy, setBusy] = useState(false)
  const [version, setVersion] = useState(0)

  const detail = useAsync(
    useCallback(async () => {
      const [ticket, comments, history] = await Promise.all([
        ticketService.get(id),
        ticketService.comments(id),
        ticketService.history(id),
      ])
      return { ticket, comments, history, version }
    }, [id, version]),
  )

  /** Өөрчлөх үйлдэл: амжилттай бол өгөгдлийг дахин татна */
  const run = async (action: () => Promise<unknown>, success: string) => {
    setBusy(true)
    try {
      await action()
      message.success(success)
      setVersion((v) => v + 1)
      return true
    } catch (e) {
      message.error((e as Error).message)
      return false
    } finally {
      setBusy(false)
    }
  }

  return { ...detail, busy, run }
}

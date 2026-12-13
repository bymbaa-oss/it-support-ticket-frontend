import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Өгөгдөл татах нийтлэг hook: loading, error, reload.
 * `fetcher`-ийг useCallback-аар тогтвортой болгож дамжуулна.
 */
export function useAsync<T>(fetcher: () => Promise<T>) {
  const [data, setData] = useState<T>()
  const [error, setError] = useState<Error>()
  const [loading, setLoading] = useState(true)
  const latest = useRef(0)

  const reload = useCallback(async () => {
    const requestId = ++latest.current
    setLoading(true)
    setError(undefined)
    try {
      const result = await fetcher()
      // Хоцорч ирсэн хуучин хариуг үл тооно
      if (requestId === latest.current) setData(result)
    } catch (e) {
      if (requestId === latest.current) setError(e as Error)
    } finally {
      if (requestId === latest.current) setLoading(false)
    }
  }, [fetcher])

  useEffect(() => {
    void reload()
  }, [reload])

  return { data, error, loading, reload }
}

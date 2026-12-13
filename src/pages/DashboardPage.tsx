import { useCallback } from 'react'
import { DataState } from '@/components/DataState'
import { PageHeader } from '@/components/PageHeader'
import { DashboardStatsView } from '@/features/dashboard/DashboardStatsView'
import { useAsync } from '@/hooks/useAsync'
import { dashboardService } from '@/services/userService'

export function DashboardPage() {
  const { data, loading, error, reload } = useAsync(useCallback(() => dashboardService.stats(), []))
  return (
    <>
      <PageHeader title="Хяналтын самбар" />
      <DataState loading={loading} error={error} onRetry={reload}>
        {data && <DashboardStatsView stats={data} />}
      </DataState>
    </>
  )
}

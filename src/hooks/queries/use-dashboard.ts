import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { dashboardApi } from '@/api/endpoints/dashboard'
import { queryKeys } from '@/api/query-keys'
import type { TransactionVolumeParams } from '@/types/dashboard'

export function useTransactionVolume(
  params?: TransactionVolumeParams,
  options?: { enabled?: boolean }
) {
  return useQuery({
    queryKey: queryKeys.dashboard.transactionVolume(params),
    queryFn: () => dashboardApi.getTransactionVolume(params),
    placeholderData: keepPreviousData,
    enabled: options?.enabled,
  })
}

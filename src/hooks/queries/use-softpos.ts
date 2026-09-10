import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { softposApi } from '@/api/endpoints/softpos'
import { queryKeys } from '@/api/query-keys'
import type { SoftposCustomerParams, SoftposStatsParams } from '@/types/softpos'

export function useSoftposStats(params?: SoftposStatsParams) {
  return useQuery({
    queryKey: queryKeys.softpos.stats(params),
    queryFn: () => softposApi.getStats(params),
  })
}

export function useSoftposCustomers(params?: SoftposCustomerParams) {
  return useQuery({
    queryKey: queryKeys.softpos.customers(params),
    queryFn: () => softposApi.getCustomers(params),
    placeholderData: keepPreviousData,
  })
}

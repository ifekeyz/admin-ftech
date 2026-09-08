import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { fraudApi } from '@/api/endpoints/fraud'
import { queryKeys } from '@/api/query-keys'
import type { FraudLogParams, FraudReportParams } from '@/types/fraud'

export function useFraudLogs(
  params?: FraudLogParams,
  options?: { refetchInterval?: number }
) {
  return useQuery({
    queryKey: queryKeys.fraud.logs(params),
    queryFn: () => fraudApi.getLogs(params),
    placeholderData: keepPreviousData,
    refetchInterval: options?.refetchInterval,
  })
}

export function useFraudReport(params?: FraudReportParams) {
  return useQuery({
    queryKey: queryKeys.fraud.report(params),
    queryFn: () => fraudApi.getReport(params),
  })
}

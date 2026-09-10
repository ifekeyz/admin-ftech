import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { agentReportsApi } from '@/api/endpoints/agent-reports'
import { queryKeys } from '@/api/query-keys'
import type { AgentReportsParams } from '@/types/agent-report'

export function useAgentReports(params?: AgentReportsParams) {
  return useQuery({
    queryKey: queryKeys.agentReports.list(params),
    queryFn: () => agentReportsApi.getAll(params),
    placeholderData: keepPreviousData,
  })
}

export function useAgentReport(staffId: string | null, params?: AgentReportsParams) {
  return useQuery({
    queryKey: queryKeys.agentReports.detail(staffId ?? '', params),
    queryFn: () => agentReportsApi.getOne(staffId as string, params),
    enabled: Boolean(staffId),
  })
}

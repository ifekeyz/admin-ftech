import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { agentKpiApi } from '@/api/endpoints/agent-kpi'
import { queryKeys } from '@/api/query-keys'
import type { AgentKpiParams } from '@/types/agent-kpi'

export function useAgentKpiSummary(params?: AgentKpiParams) {
  return useQuery({
    queryKey: queryKeys.agentKpi.summary(params),
    queryFn: () => agentKpiApi.getSummary(params),
    placeholderData: keepPreviousData,
  })
}

export function useAgentKpiDetail(
  staffId: string | null,
  params?: AgentKpiParams,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: queryKeys.agentKpi.detail(staffId ?? '', params),
    queryFn: () => agentKpiApi.getOne(staffId as string, params),
    enabled: Boolean(staffId) && (options?.enabled ?? true),
    placeholderData: keepPreviousData,
  })
}

export function useTopAgents(month?: string) {
  return useQuery({
    queryKey: queryKeys.agentKpi.top(month),
    queryFn: () => agentKpiApi.getTopPerformers(month),
    placeholderData: keepPreviousData,
  })
}

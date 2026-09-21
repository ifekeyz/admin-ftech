import { delay } from '@/api/mocks/delay'
import {
  buildAgentKpiDetail,
  buildAgentKpiSummary,
  buildTopAgents,
} from '@/api/mocks/agent-kpi.mock'
import type {
  AgentKpiDetail,
  AgentKpiParams,
  AgentKpiSummary,
  TopAgentsResponse,
} from '@/types/agent-kpi'

export const agentKpiApi = {
  // TODO(api): swap to client.get<never, AgentKpiSummary>('/agents/kpis/summary', { params })
  getSummary: async (params?: AgentKpiParams): Promise<AgentKpiSummary> => {
    await delay()
    return buildAgentKpiSummary(params)
  },

  // TODO(api): swap to client.get<never, AgentKpiDetail>(`/agents/kpis/${staffId}`, { params })
  getOne: async (
    staffId: string,
    params?: AgentKpiParams,
  ): Promise<AgentKpiDetail> => {
    await delay()
    return buildAgentKpiDetail(staffId, params)
  },

  // TODO(api): swap to client.get<never, TopAgentsResponse>('/agents/kpis/top-performers', { params: { month } })
  getTopPerformers: async (month?: string): Promise<TopAgentsResponse> => {
    await delay()
    return buildTopAgents(month)
  },
}

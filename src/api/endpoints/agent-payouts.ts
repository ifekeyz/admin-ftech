import client from '@/api/client'
import type { Paginated } from '@/types/api'
import type {
  AgentPayout,
  AgentPayoutParams,
  CreateAgentPayoutPayload,
} from '@/types/agent-payout'

interface PayoutResponse {
  message: string
  payout: AgentPayout
}

interface PayoutListResponse {
  message: string
  payouts: AgentPayout[]
  total: number
  page: number
  limit: number
}

export const agentPayoutsApi = {
  create: (payload: CreateAgentPayoutPayload) =>
    client.post<never, PayoutResponse>('/agents/payouts', payload),

  getAll: async (params?: AgentPayoutParams): Promise<Paginated<AgentPayout>> => {
    const response = await client.get<never, PayoutListResponse>('/agents/payouts', {
      params,
    })
    return {
      items: response.payouts,
      page: response.page,
      limit: response.limit,
      total: response.total,
    }
  },
}

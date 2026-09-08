import client from '@/api/client'
import type { Paginated } from '@/types/api'
import type {
  HeldFund,
  HeldFundParams,
  ResolveHeldFundPayload,
  ResolveHeldFundResult,
} from '@/types/transaction-issue'

interface HeldFundsResponse {
  message: string
  entries: HeldFund[]
  count: number
  total?: number
  page?: number
  limit?: number
}

export const transactionIssuesApi = {
  getHeldFunds: async (
    params?: HeldFundParams,
  ): Promise<Paginated<HeldFund>> => {
    const endpoint = params?.userId ? '/held-funds' : '/agents/held-funds'
    const response = await client.get<never, HeldFundsResponse>(endpoint, { params })
    return {
      items: response.entries,
      page: response.page ?? 1,
      limit: response.limit ?? response.entries.length,
      total: response.total ?? response.count,
    }
  },

  resolveHeldFund: (payload: ResolveHeldFundPayload) =>
    client.post<never, ResolveHeldFundResult>('/agents/held-funds/resolve', payload),
}

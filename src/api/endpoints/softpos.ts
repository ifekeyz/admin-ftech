import client from '@/api/client'
import type { Paginated } from '@/types/api'
import type {
  SoftposCustomer,
  SoftposCustomerList,
  SoftposCustomerParams,
  SoftposStats,
  SoftposStatsParams,
} from '@/types/softpos'

interface SoftposStatsResponse {
  message: string
  stats: SoftposStats
}

interface SoftposCustomersResponse {
  message: string
  customers: SoftposCustomer[]
  total: number
  page: number
  limit: number
}

export const softposApi = {
  getStats: async (params?: SoftposStatsParams): Promise<SoftposStats> => {
    const response = await client.get<never, SoftposStatsResponse>(
      '/reports/softpos-stats',
      { params },
    )
    return response.stats
  },

  getCustomers: async (
    params?: SoftposCustomerParams,
  ): Promise<SoftposCustomerList> => {
    const response = await client.get<never, SoftposCustomersResponse>(
      '/reports/softpos-stats/customers',
      { params },
    )
    const result: Paginated<SoftposCustomer> = {
      items: response.customers,
      page: response.page,
      limit: response.limit,
      total: response.total,
    }
    return result
  },
}

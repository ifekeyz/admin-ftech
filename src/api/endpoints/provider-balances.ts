import { delay } from '@/api/mocks/delay'
import { getProviderBalancesMock } from '@/api/mocks/provider-balances.mock'
import type { ProviderBalancesResponse } from '@/types/provider-balance'

export const providerBalancesApi = {
  // TODO(api): swap to client.get<never, ProviderBalancesResponse>('/settings/provider-balances')
  getAll: async (): Promise<ProviderBalancesResponse> => {
    await delay()
    return getProviderBalancesMock()
  },
}

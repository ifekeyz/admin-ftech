import { useQuery } from '@tanstack/react-query'
import { providerBalancesApi } from '@/api/endpoints/provider-balances'
import { queryKeys } from '@/api/query-keys'

export function useProviderBalances() {
  return useQuery({
    queryKey: queryKeys.providerBalances.list(),
    queryFn: () => providerBalancesApi.getAll(),
  })
}

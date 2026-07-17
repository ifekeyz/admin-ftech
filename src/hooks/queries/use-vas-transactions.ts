import { useQuery, keepPreviousData } from '@tanstack/react-query'
import {
  vasTransactionsApi,
  type VasTransactionsParams,
} from '@/api/endpoints/vas-transactions'
import { queryKeys } from '@/api/query-keys'

export function useVasTransactions(params?: VasTransactionsParams) {
  return useQuery({
    queryKey: queryKeys.vasTransactions.list(params),
    queryFn: () => vasTransactionsApi.getAll(params),
    placeholderData: keepPreviousData,
  })
}

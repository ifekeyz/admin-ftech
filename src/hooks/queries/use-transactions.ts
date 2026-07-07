import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { transactionsApi } from '@/api/endpoints/transactions'
import { queryKeys } from '@/api/query-keys'
import type { TransactionListParams } from '@/types/transaction'

export function useTransactions(params?: TransactionListParams) {
  return useQuery({
    queryKey: queryKeys.transactions.list(params),
    queryFn: () => transactionsApi.getAll(params),
    placeholderData: keepPreviousData,
  })
}

export function useTransaction(transactionId: string | null) {
  return useQuery({
    queryKey: queryKeys.transactions.detail(transactionId ?? ''),
    queryFn: () => transactionsApi.getOne(transactionId as string),
    enabled: Boolean(transactionId),
  })
}

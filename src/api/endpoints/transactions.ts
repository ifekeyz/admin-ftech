import client from '@/api/client'
import type { Paginated } from '@/types/api'
import type { Transaction, TransactionListParams } from '@/types/transaction'

export const transactionsApi = {
  getAll: (params?: TransactionListParams) =>
    client.get<never, Paginated<Transaction>>('/users/transactions', {
      params,
    }),

  getOne: (transactionId: string) =>
    client.get<never, Transaction>(`/users/transactions/${transactionId}`),
}

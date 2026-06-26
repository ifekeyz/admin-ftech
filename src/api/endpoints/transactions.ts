import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type { Transaction } from '@/types/transaction'

export const transactionsApi = {
  getAll: (params?: PaginationParams) =>
    client.get<never, Paginated<Transaction>>('/users/transactions', { params }),

  getOne: (transactionId: string) =>
    client.get<never, Transaction>(`/users/transactions/${transactionId}`),
}

import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type { VasBreakdown, VasTransactionItem } from '@/types/vas'

export interface VasTransactionsParams extends PaginationParams {
  status?: string
  transactionType?: string
}

export interface VasTransactionsResult extends Paginated<VasTransactionItem> {
  breakdown: VasBreakdown
}

export const vasTransactionsApi = {
  getAll: (params?: VasTransactionsParams) =>
    client.get<never, VasTransactionsResult>('/users/vas-transactions', {
      params,
    }),
}

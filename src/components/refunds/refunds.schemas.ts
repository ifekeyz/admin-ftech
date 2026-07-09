import type { RefundStatus, RefundType } from '@/types/refund'

export interface RefundFilterValues {
  search: string
  type: RefundType | 'all'
  status: RefundStatus | 'all'
  startDate?: Date
  endDate?: Date
}

export const EMPTY_REFUND_FILTERS: RefundFilterValues = {
  search: '',
  type: 'all',
  status: 'all',
  startDate: undefined,
  endDate: undefined,
}

export interface RefundActionSuccessState {
  title: string
  description: string
}

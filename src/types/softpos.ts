import type { Paginated } from '@/types/api'

export interface SoftposStatsParams {
  fromDate?: string
  toDate?: string
}

export interface SoftposStats {
  period: { fromDate: string | null; toDate: string | null }
  summary: {
    totalSalesCount: number
    totalSalesVolume: number
    totalSettlementCount: number
    totalSettlementVolume: number
    totalRefundCount: number
    totalRefundVolume: number
    totalReversalCount: number
    totalReversalVolume: number
  }
  accounts: {
    enabledCustomerCount: number
    activeAccountCount: number
    totalFloatBalance: number
  }
  dailyVolume: { date: string; count: number; totalAmount: number }[]
}

export interface SoftposCustomer {
  _id: string
  userId: string
  email: string
  firstName?: string
  lastName?: string
  salesCount: number
  totalVolume: number
  lastSaleAt?: string
}

export interface SoftposCustomerParams {
  page?: number
  limit?: number
}

export type SoftposCustomerList = Paginated<SoftposCustomer>

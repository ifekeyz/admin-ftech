import type { Paginated } from '@/types/api'

export interface HeldFund {
  userId: string
  fullName: string
  email: string
  accountNumber: string
  currency: string
  reference: string
  amount: number
  createdAt: string
}

export interface HeldFundParams {
  userId?: string
  page?: number
  limit?: number
}

export type HeldFundList = Paginated<HeldFund>

export interface ResolveHeldFundPayload {
  userId: string
  reference: string
}

export interface ResolveHeldFundResult {
  amount: number
}

export type { TxnStatus } from '@/types/transaction'
import type { TxnStatus } from '@/types/transaction'

export interface TransactionRow {
  id: string
  reference: string
  user: string
  userEmail: string
  amount: string
  channel: string
  status: TxnStatus
  date: string
  time: string
}

export interface TransactionDetail {
  id: string
  reference: string
  user: string
  userEmail: string
  amount: string
  channel: string
  status: TxnStatus
  timestamp: string
  description: string
  flagIssue: boolean
}

export const TXN_STATUS_FILTERS = ['completed', 'failed', 'pending'] as const

export const TXN_STATUS_FILTER_LABEL: Record<
  (typeof TXN_STATUS_FILTERS)[number],
  string
> = {
  completed: 'Completed',
  failed: 'Failed',
  pending: 'Pending',
}

export const TXN_CHANNELS = [
  'Bank Transfer',
  'Wallet Funding',
  'Wallet Debit',
  'Airtime Purchase',
  'Bill Payment',
  'BVN Printing',
  'VAT',
] as const

export const EXPORT_FORMATS = ['CSV', 'Excel', 'PDF'] as const

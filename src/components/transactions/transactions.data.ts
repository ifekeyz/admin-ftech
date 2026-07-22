export type { TxnStatus } from '@/types/transaction'
import type { TxnStatus } from '@/types/transaction'

export interface TransactionRow {
  id: string
  transactionCode: string
  reference: string
  user: string
  userEmail: string
  amount: string
  channel: string
  status: TxnStatus
  date: string
  time: string
  relativeDate: string
}

export interface TransactionDetail {
  id: string
  transactionCode: string
  reference: string
  user: string
  userEmail: string
  userPhone: string
  accountType: string
  kyc: string
  amount: string
  channel: string
  status: TxnStatus
  timestamp: string
  description: string
  narration: string
  disputeNote: string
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

export const DATE_RANGE_PRESETS = ['all', 'today', 'last7', 'last30'] as const

export type DateRangePreset = (typeof DATE_RANGE_PRESETS)[number]

export const DATE_RANGE_PRESET_LABEL: Record<DateRangePreset, string> = {
  all: 'All Time',
  today: 'Today',
  last7: 'Last 7 Days',
  last30: 'Last 30 Days',
}

export const FAILED_PENDING_TABS = ['Failed', 'Pending'] as const

export type FailedPendingTab = (typeof FAILED_PENDING_TABS)[number]

export const FAILED_PENDING_TAB_STATUS: Record<FailedPendingTab, string> = {
  Failed: 'failed',
  Pending: 'pending',
}

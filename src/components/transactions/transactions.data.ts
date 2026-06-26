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
}

export const TXN_STATUSES = ['successful', 'failed', 'pending'] as const
export const TXN_CHANNELS = [
  'Bank Transfer',
  'Airtime Purchase',
  'BVN Printing',
  'Bill Payment',
] as const
export const EXPORT_FORMATS = ['CSV', 'Excel', 'PDF'] as const

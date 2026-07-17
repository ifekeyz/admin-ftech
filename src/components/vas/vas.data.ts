import type { VasTransactionStatus } from '@/types/vas'

export interface VasTransactionRow {
  id: string
  transactionId: string
  userName: string
  userEmail: string
  userId: string
  type: string
  amount: string
  status: VasTransactionStatus
  date: string
  flagged: boolean
}

export const VAS_STATUS_LABEL: Record<VasTransactionStatus, string> = {
  completed: 'Completed',
  failed: 'Failed',
  pending: 'Pending',
}

export const VAS_STATUS_BADGE_STYLES: Record<VasTransactionStatus, string> = {
  completed: 'bg-green-100 text-green-700',
  failed: 'bg-destructive/10 text-destructive',
  pending: 'bg-amber-100 text-amber-700',
}

export const VAS_STATUS_OPTIONS: VasTransactionStatus[] = [
  'completed',
  'failed',
  'pending',
]

import type { RefundStatus, RefundType } from '@/types/refund'

export const REFUND_TYPE_LABELS: Record<RefundType, string> = {
  vas: 'VAS',
  card: 'Card',
  transfer: 'Transfer',
}

export const REFUND_TYPES = Object.keys(REFUND_TYPE_LABELS) as RefundType[]

export const REFUND_STATUS_LABELS: Record<RefundStatus, string> = {
  'auto-approved': 'Auto-approved',
  'pending-review': 'Pending Review',
  approved: 'Approved',
  'on-hold-fraud': 'On Hold (Fraud)',
  rejected: 'Rejected',
}

export const REFUND_STATUSES = Object.keys(
  REFUND_STATUS_LABELS,
) as RefundStatus[]

export const REFUND_STATUS_BADGE_STYLES: Record<RefundStatus, string> = {
  'auto-approved': 'bg-green-100 text-green-700',
  'pending-review': 'bg-amber-100 text-amber-700',
  approved: 'bg-green-100 text-green-700',
  'on-hold-fraud': 'bg-destructive/10 text-destructive',
  rejected: 'bg-slate-100 text-slate-600',
}

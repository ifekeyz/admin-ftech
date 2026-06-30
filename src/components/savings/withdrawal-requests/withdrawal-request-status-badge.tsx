import { cn } from '@/lib/utils'
import type { WithdrawalRequestStatus } from '@/types/savings'

const STATUS_STYLES: Record<WithdrawalRequestStatus, string> = {
  new: 'bg-brand-100 text-brand-700',
  'awaiting-checker': 'bg-amber-100 text-amber-700',
  'pending-review': 'bg-blue-100 text-blue-700',
  approved: 'bg-green-100 text-green-700',
  rejected: 'bg-destructive/10 text-destructive',
  escalated: 'bg-red-100 text-red-700',
}

const STATUS_LABELS: Record<WithdrawalRequestStatus, string> = {
  new: 'New',
  'awaiting-checker': 'Awaiting Checker',
  'pending-review': 'Pending Review',
  approved: 'Approved',
  rejected: 'Rejected',
  escalated: 'Escalated',
}

interface WithdrawalRequestStatusBadgeProps {
  status: WithdrawalRequestStatus
}

export function WithdrawalRequestStatusBadge({ status }: WithdrawalRequestStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        STATUS_STYLES[status],
      )}
    >
      {STATUS_LABELS[status]}
    </span>
  )
}

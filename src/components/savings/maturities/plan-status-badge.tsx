import { cn } from '@/lib/utils'
import type { PlanStatus } from '@/types/savings'

const STATUS_STYLES: Record<PlanStatus, string> = {
  active: 'bg-brand-100 text-brand-700',
  'on-track': 'bg-brand-100 text-brand-700',
  due: 'bg-amber-100 text-amber-700',
  'pending-payout': 'bg-blue-100 text-blue-700',
  failed: 'bg-destructive/10 text-destructive',
  held: 'bg-orange-100 text-orange-700',
  'early-break-requested': 'bg-purple-100 text-purple-700',
  completed: 'bg-muted text-muted-foreground',
  pending: 'bg-blue-100 text-blue-700',
  escalated: 'bg-red-100 text-red-700',
  scheduled: 'bg-sky-100 text-sky-700',
}

const STATUS_LABELS: Record<PlanStatus, string> = {
  active: 'Active',
  'on-track': 'On Track',
  due: 'Due',
  'pending-payout': 'Pending Payout',
  failed: 'Failed',
  held: 'Held',
  'early-break-requested': 'Early Break Req.',
  completed: 'Completed',
  pending: 'Pending',
  escalated: 'Escalated',
  scheduled: 'Scheduled',
}

interface PlanStatusBadgeProps {
  status: PlanStatus
}

export function PlanStatusBadge({ status }: PlanStatusBadgeProps) {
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

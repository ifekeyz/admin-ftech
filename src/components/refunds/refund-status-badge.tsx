import { cn } from '@/lib/utils'
import type { RefundStatus } from '@/types/refund'
import {
  REFUND_STATUS_BADGE_STYLES,
  REFUND_STATUS_LABELS,
} from './refund-labels.data'

interface RefundStatusBadgeProps {
  status: RefundStatus
  className?: string
}

export function RefundStatusBadge({
  status,
  className,
}: RefundStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        REFUND_STATUS_BADGE_STYLES[status],
        className,
      )}
    >
      {REFUND_STATUS_LABELS[status]}
    </span>
  )
}

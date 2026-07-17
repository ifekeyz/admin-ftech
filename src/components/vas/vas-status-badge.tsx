import { cn } from '@/lib/utils'
import type { VasTransactionStatus } from '@/types/vas'
import { VAS_STATUS_BADGE_STYLES, VAS_STATUS_LABEL } from './vas.data'

interface VasStatusBadgeProps {
  status: VasTransactionStatus
  className?: string
}

export function VasStatusBadge({ status, className }: VasStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        VAS_STATUS_BADGE_STYLES[status],
        className
      )}
    >
      {VAS_STATUS_LABEL[status]}
    </span>
  )
}

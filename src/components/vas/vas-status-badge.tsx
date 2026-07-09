import { cn } from '@/lib/utils'
import type { VasTxnStatus } from '@/types/vas'
import { VAS_STATUS_BADGE_STYLES, VAS_STATUS_LABELS } from './vas-labels.data'

interface VasStatusBadgeProps {
  status: VasTxnStatus
  className?: string
}

export function VasStatusBadge({ status, className }: VasStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        VAS_STATUS_BADGE_STYLES[status],
        className,
      )}
    >
      {VAS_STATUS_LABELS[status]}
    </span>
  )
}

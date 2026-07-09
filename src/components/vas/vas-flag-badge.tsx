import { cn } from '@/lib/utils'
import type { VasFlag } from '@/types/vas'
import { VAS_FLAG_BADGE_STYLES, VAS_FLAG_LABELS } from './vas-labels.data'

interface VasFlagBadgeProps {
  flag?: VasFlag
  className?: string
}

export function VasFlagBadge({ flag, className }: VasFlagBadgeProps) {
  if (!flag) {
    return <span className='text-sm text-muted-foreground'>—</span>
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        VAS_FLAG_BADGE_STYLES[flag],
        className,
      )}
    >
      {VAS_FLAG_LABELS[flag]}
    </span>
  )
}

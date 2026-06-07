import { cn } from '@/lib/utils'
import { type FlagStatus } from './dashboard.data'

const BADGE_STYLE: Record<FlagStatus, string> = {
  'Under Review': 'bg-[#FF8D2840] text-[#B7791F]',
  Flagged: 'bg-[#FF383C40] text-[#FF383C]',
  Investigating: 'bg-[#BABABA] text-[#4B5563]',
}

interface StatusBadgeProps {
  status: FlagStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'shrink-0 rounded-full px-3 py-1 text-xs font-semibold',
        BADGE_STYLE[status]
      )}
    >
      {status}
    </span>
  )
}

import { cn } from '@/lib/utils'
import { type FlagStatus } from './dashboard.data'

const BADGE_STYLE: Record<FlagStatus, string> = {
  'Under Review': 'bg-[#FAEEDA] text-[#854F0B]',
  Flagged: 'bg-[#FCEBEB] text-[#791F1F]',
  Investigating: 'bg-[#F1F2F1] text-[#5F5E5A]',
}

interface StatusBadgeProps {
  status: FlagStatus
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'shrink-0 rounded-full px-3 py-1 text-xs font-semibold',
        BADGE_STYLE[status],
      )}
    >
      {status}
    </span>
  )
}

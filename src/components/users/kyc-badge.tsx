import { cn } from '@/lib/utils'
import { type KycStatus } from './users.data'

const BADGE_STYLE: Record<KycStatus, string> = {
  Verified: 'bg-[#34C7591F] text-[#2F9E44]',
  Pending: 'bg-[#FF8D281F] text-[#E08A3C]',
  Rejected: 'bg-[#FF383C1F] text-[#E03131]',
}

interface KycBadgeProps {
  status: KycStatus
  className?: string
}

export function KycBadge({ status, className }: KycBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold',
        BADGE_STYLE[status],
        className,
      )}
    >
      {status}
    </span>
  )
}

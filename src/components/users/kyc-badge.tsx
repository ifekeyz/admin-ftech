import { cn } from '@/lib/utils'
import { type KycTier } from './users.data'

const BADGE_STYLE: Record<KycTier, string> = {
  None: 'bg-[#8686861F] text-[#6B6B6B]',
  'Tier 1': 'bg-[#FF8D281F] text-[#E08A3C]',
  'Tier 2': 'bg-[#2F80ED1F] text-[#2F80ED]',
  'Tier 3': 'bg-[#34C7591F] text-[#2F9E44]',
}

interface KycBadgeProps {
  tier: KycTier
  className?: string
}

export function KycBadge({ tier, className }: KycBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold',
        BADGE_STYLE[tier],
        className
      )}
    >
      {tier}
    </span>
  )
}

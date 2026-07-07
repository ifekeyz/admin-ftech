import { cn } from '@/lib/utils'
import type { CardStatus } from '@/types/card'
import {
  CARD_STATUS_BADGE_STYLES,
  CARD_STATUS_LABELS,
} from './card-labels.data'

interface CardStatusBadgeProps {
  status: CardStatus
  className?: string
}

export function CardStatusBadge({ status, className }: CardStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        CARD_STATUS_BADGE_STYLES[status],
        className,
      )}
    >
      {CARD_STATUS_LABELS[status]}
    </span>
  )
}

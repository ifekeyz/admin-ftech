import { cn } from '@/lib/utils'
import type { CardAction, CardStatus } from '@/types/card'
import {
  CARD_ACTION_LABELS,
  DESTRUCTIVE_CARD_ACTIONS,
  availableCardActions,
} from './card-actions.data'

interface CardActionsGridProps {
  status: CardStatus
  onAction: (action: CardAction) => void
}

export function CardActionsGrid({ status, onAction }: CardActionsGridProps) {
  const actions = availableCardActions(status)

  if (actions.length === 0) {
    return (
      <p className='rounded-[10px] bg-[#F6F6F6] p-4 text-center text-sm text-muted-foreground'>
        This card is terminated. No further actions are available.
      </p>
    )
  }

  return (
    <div className='grid grid-cols-2 gap-2.5'>
      {actions.map((action) => {
        const destructive = DESTRUCTIVE_CARD_ACTIONS.has(action)
        return (
          <button
            key={action}
            type='button'
            onClick={() => onAction(action)}
            className={cn(
              'w-full rounded-[10px] px-3 py-3 text-center text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-500/40',
              destructive
                ? 'bg-destructive/10 text-destructive hover:bg-destructive/15'
                : 'border border-[#D2D2D2] bg-card text-foreground hover:bg-muted',
            )}
          >
            {CARD_ACTION_LABELS[action]}
          </button>
        )
      })}
    </div>
  )
}

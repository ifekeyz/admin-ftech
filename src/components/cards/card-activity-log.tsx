import { EmptyState } from '@/components/common'
import { cn } from '@/lib/utils'
import type { CardActivityEvent } from '@/types/card'
import {
  CARD_ACTIVITY_RESULT_LABELS,
  CARD_ACTIVITY_RESULT_STYLES,
} from './card-labels.data'

interface CardActivityLogProps {
  events: CardActivityEvent[]
}

export function CardActivityLog({ events }: CardActivityLogProps) {
  if (events.length === 0) {
    return (
      <EmptyState
        title='No activity yet.'
        description='Authorizations, settlements, and admin actions on this card will appear here.'
      />
    )
  }

  return (
    <div className='flex flex-col gap-3'>
      {events.map((event) => (
        <div
          key={event.id}
          className='flex flex-col gap-1.5 rounded-[10px] border border-[#F1F1F1] bg-[#F6F6F6] p-4'
        >
          <div className='flex items-start justify-between gap-3'>
            <span className='text-sm font-semibold text-foreground'>
              {event.event}
            </span>
            <span
              className={cn(
                'shrink-0 text-xs font-semibold',
                CARD_ACTIVITY_RESULT_STYLES[event.result],
              )}
            >
              {CARD_ACTIVITY_RESULT_LABELS[event.result]}
            </span>
          </div>
          <p className='text-xs text-muted-foreground'>{event.timestamp}</p>
          <div className='flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-foreground'>
            <span>{event.amount}</span>
            <span className='text-muted-foreground'>·</span>
            <span className='text-muted-foreground'>{event.channel}</span>
          </div>
          <div className='flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground'>
            <span>Actor: {event.actor}</span>
            <span>·</span>
            <span>Ref: {event.ref}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

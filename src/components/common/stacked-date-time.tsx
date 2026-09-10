import { formatFullDate, formatTime } from '@/lib/utils'

interface StackedDateTimeProps {
  value?: string | null
}

/** Date on the first line, time muted underneath. */
export function StackedDateTime({ value }: StackedDateTimeProps) {
  return (
    <span className='block leading-tight'>
      {formatFullDate(value)}
      <span className='mt-0.5 block text-xs text-muted-foreground'>
        {formatTime(value)}
      </span>
    </span>
  )
}

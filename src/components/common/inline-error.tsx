import { cn } from '@/lib/utils'
import { getApiMessage } from '@/lib/api-error'
import WarningIcon from '@/assets/svgs/WarningIcon'

interface InlineErrorProps {
  error: unknown
  className?: string
}

export function InlineError({ error, className }: InlineErrorProps) {
  if (!error) return null
  return (
    <div
      role='alert'
      aria-live='assertive'
      className={cn(
        'flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-destructive',
        'animate-in fade-in-0 slide-in-from-top-1 duration-200',
        className
      )}
    >
      <span className='mt-px size-5 shrink-0' aria-hidden>
        <WarningIcon />
      </span>
      <p className='text-sm font-medium leading-snug'>{getApiMessage(error)}</p>
    </div>
  )
}

import { cn } from '@/lib/utils'
import { getApiMessage } from '@/lib/api-error'

interface InlineErrorProps {
  error: unknown
  className?: string
}

export function InlineError({ error, className }: InlineErrorProps) {
  if (!error) return null
  return (
    <div
      role='alert'
      className={cn(
        'mb-4 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive',
        className
      )}
    >
      {getApiMessage(error)}
    </div>
  )
}

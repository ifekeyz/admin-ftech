import { cn } from '@/lib/utils'
import { getApiMessage } from '@/lib/api-error'
import WarningIcon from '@/assets/svgs/WarningIcon'

interface ErrorStateProps {
  error: unknown
  title?: string
  onRetry?: () => void
  className?: string
}

export function ErrorState({
  error,
  title = 'Something went wrong',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role='alert'
      className={cn(
        'grid place-items-center gap-3 px-6 py-16 text-center',
        className
      )}
    >
      <span className='grid size-12 place-items-center rounded-full bg-destructive/10 text-destructive'>
        <span className='size-6'>
          <WarningIcon />
        </span>
      </span>
      <div className='space-y-1'>
        <p className='text-base font-semibold text-foreground'>{title}</p>
        <p className='mx-auto max-w-sm text-sm text-muted-foreground'>
          {getApiMessage(error)}
        </p>
      </div>
      {onRetry && (
        <button
          type='button'
          onClick={onRetry}
          className='mt-1 rounded-full bg-navy-700 px-5 py-2.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
        >
          Try again
        </button>
      )}
    </div>
  )
}

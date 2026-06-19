import { cn } from '@/lib/utils'
import { Spinner } from '@/components/ui/spinner'

interface LoadingStateProps {
  label?: string
  className?: string
}

export function LoadingState({
  label = 'Loading…',
  className,
}: LoadingStateProps) {
  return (
    <div
      role='status'
      className={cn(
        'grid place-items-center gap-3 px-6 py-16 text-center',
        className
      )}
    >
      <Spinner className='size-7 text-brand-600' />
      <p className='text-sm font-medium text-muted-foreground'>{label}</p>
    </div>
  )
}

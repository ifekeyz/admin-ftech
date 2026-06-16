import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  className?: string
}

export function EmptyState({
  title,
  description,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'grid place-items-center gap-3 px-6 py-16 text-center',
        className
      )}
    >
      {icon && (
        <span className='grid size-12 place-items-center rounded-full bg-muted text-muted-foreground'>
          <span className='size-6'>{icon}</span>
        </span>
      )}
      <div className='space-y-1'>
        <p className='text-base font-semibold text-foreground'>{title}</p>
        {description && (
          <p className='mx-auto max-w-sm text-sm text-muted-foreground'>
            {description}
          </p>
        )}
      </div>
    </div>
  )
}

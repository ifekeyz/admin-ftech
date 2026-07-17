import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PanelProps {
  title: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
  className?: string
  contentClassName?: string
}

export function Panel({
  title,
  subtitle,
  action,
  children,
  className,
  contentClassName,
}: PanelProps) {
  return (
    <section
      className={cn(
        'rounded-[12px] bg-card border border-[#D2D2D266] h-full',
        className,
      )}
    >
      <header className='flex items-start justify-between gap-3 border-b border-[#D2D2D2] mx-5 py-4'>
        <div>
          <h2 className='text-lg font-bold text-foreground'>{title}</h2>
          {subtitle && (
            <p className='mt-1 text-[13px] text-muted-foreground'>{subtitle}</p>
          )}
        </div>
        {action}
      </header>
      <div className={cn('p-5', contentClassName)}>{children}</div>
    </section>
  )
}

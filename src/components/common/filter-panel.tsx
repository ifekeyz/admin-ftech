import { type ReactNode, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FilterPanelProps {
  children: ReactNode
}

export function FilterPanel({ children }: FilterPanelProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className='flex flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
      <button
        type='button'
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className='flex items-center justify-between outline-none lg:hidden'
      >
        <span className='text-lg font-semibold text-foreground'>Filters</span>
        <ChevronDown
          className={cn(
            'size-5 text-muted-foreground transition-transform',
            expanded && 'rotate-180'
          )}
        />
      </button>

      <div
        className={cn('flex-col gap-6 lg:flex', expanded ? 'flex' : 'hidden')}
      >
        {children}
      </div>
    </div>
  )
}

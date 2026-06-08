import { cn } from '@/lib/utils'

interface SegmentedTabsProps<T extends string> {
  tabs: readonly T[]
  active: T
  onChange: (tab: T) => void
}

export function SegmentedTabs<T extends string>({
  tabs,
  active,
  onChange,
}: SegmentedTabsProps<T>) {
  return (
    <div
      role='tablist'
      className='flex gap-1 overflow-x-auto rounded-[12px] bg-[#F6F6F6] p-1.5'
    >
      {tabs.map((tab) => (
        <button
          key={tab}
          type='button'
          role='tab'
          aria-selected={tab === active}
          onClick={() => onChange(tab)}
          className={cn(
            'flex-1 shrink-0 rounded-[8px] px-4 py-3 text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-navy-700/40',
            tab === active
              ? 'bg-navy-700 text-white'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

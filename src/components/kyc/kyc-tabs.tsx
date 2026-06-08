import { cn } from '@/lib/utils'
import { KYC_TABS, type KycTab } from './kyc.data'

interface KycTabsProps {
  active: KycTab
  onChange: (tab: KycTab) => void
}

export function KycTabs({ active, onChange }: KycTabsProps) {
  return (
    <div
      role='tablist'
      className='flex gap-1 overflow-x-auto rounded-[12px] bg-[#F6F6F6] p-1.5'
    >
      {KYC_TABS.map((tab) => (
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
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

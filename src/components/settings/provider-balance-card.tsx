import { formatCurrency } from '@/lib/utils'
import type { ProviderBalance } from '@/types/provider-balance'
import { DEFAULT_PROVIDER_ICON, PROVIDER_ICONS } from './provider-balances.data'

interface ProviderBalanceCardProps {
  provider: ProviderBalance
}

export function ProviderBalanceCard({ provider }: ProviderBalanceCardProps) {
  const Icon = PROVIDER_ICONS[provider.id] ?? DEFAULT_PROVIDER_ICON
  const isUnavailable = provider.balance === null

  return (
    <div className='flex h-full items-start justify-between gap-4 rounded-[16px] border border-[#D2D2D266] bg-card p-5 sm:p-6'>
      <div className='min-w-0'>
        <p className='text-sm text-muted-foreground'>{provider.name} balance</p>
        <p
          className={
            isUnavailable
              ? 'mt-3 text-[28px] leading-none font-bold text-muted-foreground'
              : 'mt-3 truncate text-[28px] leading-none font-bold text-foreground'
          }
        >
          {isUnavailable
            ? 'Unavailable'
            : formatCurrency(provider.balance, provider.currency)}
        </p>
      </div>
      <span className='grid size-12 shrink-0 place-items-center rounded-[10px] bg-navy-700 text-white'>
        <Icon className='size-5' />
      </span>
    </div>
  )
}

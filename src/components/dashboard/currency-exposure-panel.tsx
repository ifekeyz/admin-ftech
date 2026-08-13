import { Globe2 } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { useCurrencyExposure } from '@/hooks'
import { LoadingState, ErrorState } from '@/components/common'
import { DASHBOARD_INSIGHTS_POLL_INTERVAL_MS } from '@/lib/constants'
import { IconTile } from './icon-tile'

export function CurrencyExposurePanel() {
  const { data, isLoading, isError, error, refetch } = useCurrencyExposure({
    refetchInterval: DASHBOARD_INSIGHTS_POLL_INTERVAL_MS,
  })

  return (
    <div className='flex h-full flex-col gap-4 rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='flex items-start justify-between gap-3'>
        <div>
          <h2 className='text-lg font-bold text-foreground'>
            Currency Exposure
          </h2>
          <p className='mt-1 text-[13px] text-muted-foreground'>
            Non-NGN balances held by customers
          </p>
        </div>
        <IconTile className='bg-navy-700'>
          <Globe2 className='size-5' />
        </IconTile>
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading || !data ? (
        <LoadingState label='Loading currency exposure…' />
      ) : (
        <ul className='flex flex-1 flex-col justify-center divide-y divide-[#F2F2F2]'>
          {data.map((entry) => (
            <li
              key={entry.currency}
              className='flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0'
            >
              <div className='flex items-center gap-3'>
                <span className='grid size-9 shrink-0 place-items-center rounded-full bg-muted text-xs font-bold text-foreground'>
                  {entry.currency}
                </span>
                <span className='text-sm text-muted-foreground'>
                  {entry.totalCustomers.toLocaleString()} accounts
                </span>
              </div>
              <span className='shrink-0 font-semibold tabular-nums text-foreground'>
                {formatCurrency(entry.totalBalance, entry.currency)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

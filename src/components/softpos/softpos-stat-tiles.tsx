import { formatNaira } from '@/lib/utils'
import type { SoftposStats } from '@/types/softpos'

interface SoftposStatTilesProps {
  stats: SoftposStats
}

export function SoftposStatTiles({ stats }: SoftposStatTilesProps) {
  const { summary, accounts } = stats

  const flow = [
    {
      label: 'Sales',
      count: summary.totalSalesCount,
      volume: summary.totalSalesVolume,
    },
    {
      label: 'Settlements',
      count: summary.totalSettlementCount,
      volume: summary.totalSettlementVolume,
    },
    {
      label: 'Refunds',
      count: summary.totalRefundCount,
      volume: summary.totalRefundVolume,
    },
    {
      label: 'Reversals',
      count: summary.totalReversalCount,
      volume: summary.totalReversalVolume,
    },
  ]

  const accountTiles = [
    { label: 'Enabled Customers', value: accounts.enabledCustomerCount.toLocaleString() },
    { label: 'Active Accounts', value: accounts.activeAccountCount.toLocaleString() },
    { label: 'Float Balance', value: formatNaira(accounts.totalFloatBalance) },
  ]

  return (
    <div className='flex flex-col gap-4'>
      <div className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
        {flow.map((tile) => (
          <div
            key={tile.label}
            className='flex flex-col gap-1 rounded-[12px] bg-muted p-4'
          >
            <span className='text-xs font-medium tracking-wide text-muted-foreground uppercase'>
              {tile.label}
            </span>
            <span className='text-xl font-bold text-foreground'>
              {formatNaira(tile.volume)}
            </span>
            <span className='text-sm text-muted-foreground'>
              {tile.count.toLocaleString()} transaction
              {tile.count === 1 ? '' : 's'}
            </span>
          </div>
        ))}
      </div>

      <div className='grid grid-cols-1 gap-3 sm:grid-cols-3'>
        {accountTiles.map((tile) => (
          <div
            key={tile.label}
            className='flex flex-col gap-1 rounded-[12px] border border-[#F1F1F1] p-4'
          >
            <span className='text-xs font-medium tracking-wide text-muted-foreground uppercase'>
              {tile.label}
            </span>
            <span className='text-lg font-bold text-foreground'>{tile.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

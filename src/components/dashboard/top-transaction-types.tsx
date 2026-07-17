import { formatNaira } from '@/lib/utils'
import type { TransactionVolumeTypeEntry } from '@/types/dashboard'

interface TopTransactionTypesProps {
  typeBreakdown: TransactionVolumeTypeEntry[]
  limit?: number
}

const MIN_BAR_PERCENT = 3

export function TopTransactionTypes({
  typeBreakdown,
  limit = 5,
}: TopTransactionTypesProps) {
  const top = [...typeBreakdown]
    .sort((a, b) => b.totalAmount - a.totalAmount)
    .slice(0, limit)

  if (top.length === 0) {
    return (
      <p className='text-sm text-muted-foreground'>
        No transaction types for this period.
      </p>
    )
  }

  const max = top[0].totalAmount || 1

  return (
    <div className='flex flex-col gap-1'>
      <p className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
        Top Transaction Types
      </p>
      {top.map((entry) => (
        <div
          key={entry.type}
          className='flex flex-col gap-1.5 border-b border-[#F2F2F2] py-3 last:border-0'
        >
          <div className='flex items-center justify-between gap-4 text-sm'>
            <span className='truncate text-foreground'>{entry.type}</span>
            <span className='shrink-0 tabular-nums text-muted-foreground'>
              {formatNaira(entry.totalAmount)}
            </span>
          </div>
          <div className='h-1.5 rounded-full bg-muted'>
            <div
              className='h-1.5 rounded-full bg-navy-700'
              style={{
                width: `${Math.max((entry.totalAmount / max) * 100, MIN_BAR_PERCENT)}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

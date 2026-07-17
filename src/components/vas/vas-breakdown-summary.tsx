import { formatNaira } from '@/lib/utils'
import type { VasBreakdown } from '@/types/vas'

interface VasBreakdownSummaryProps {
  breakdown: VasBreakdown
}

export function VasBreakdownSummary({ breakdown }: VasBreakdownSummaryProps) {
  const entries = Object.entries(breakdown)

  if (entries.length === 0) return null

  return (
    <div className='grid grid-cols-2 gap-3 rounded-[16px] bg-card p-5 sm:grid-cols-4 sm:p-6'>
      {entries.map(([type, stats]) => (
        <div
          key={type}
          className='flex flex-col gap-1 rounded-[10px] bg-muted p-4'
        >
          <span className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
            {type}
          </span>
          <span className='text-lg font-bold text-foreground'>
            {stats.count} txns
          </span>
          <span className='text-sm text-muted-foreground'>
            {formatNaira(stats.totalAmount)}
          </span>
        </div>
      ))}
    </div>
  )
}

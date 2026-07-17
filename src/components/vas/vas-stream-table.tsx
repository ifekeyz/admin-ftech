import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable } from '@/components/common'
import { VAS_STREAM_COLUMNS } from './vas-stream-table.columns'
import type { VasTransactionRow } from './vas.data'

interface VasStreamTableProps {
  rows: VasTransactionRow[]
  onReview: (row: VasTransactionRow) => void
  className?: string
}

export function VasStreamTable({
  rows,
  onReview,
  className,
}: VasStreamTableProps) {
  return (
    <ResponsiveTable
      className={className}
      columns={VAS_STREAM_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      fixedLayout
      minWidth={1000}
      actionClassName='w-[110px] whitespace-nowrap'
      renderActions={(row) => (
        <button
          type='button'
          onClick={() => onReview(row)}
          className='inline-flex items-center gap-1.5 text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
        >
          <span className='size-5 text-[#031E3C]'>
            <Eye2Icon />
          </span>
          Review
        </button>
      )}
    />
  )
}

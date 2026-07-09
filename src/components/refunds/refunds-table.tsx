import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable } from '@/components/common'
import { REFUND_COLUMNS } from './refunds-table.columns'
import type { Refund } from '@/types/refund'

interface RefundsTableProps {
  rows: Refund[]
  onView: (row: Refund) => void
  className?: string
}

export function RefundsTable({ rows, onView, className }: RefundsTableProps) {
  return (
    <ResponsiveTable
      className={className}
      columns={REFUND_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      minWidth={1040}
      renderActions={(row) => (
        <button
          type='button'
          onClick={() => onView(row)}
          className='inline-flex items-center gap-1.5 text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
        >
          <span className='size-5 text-[#031E3C]'>
            <Eye2Icon />
          </span>
          View
        </button>
      )}
    />
  )
}

import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable } from '@/components/common'
import { LOAN_COLUMNS } from './loans-table.columns'
import { type LoanRow } from './loans.data'

interface LoansTableProps {
  rows: LoanRow[]
  onView: (row: LoanRow) => void
}

export function LoansTable({ rows, onView }: LoansTableProps) {
  return (
    <ResponsiveTable
      columns={LOAN_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      minWidth={860}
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

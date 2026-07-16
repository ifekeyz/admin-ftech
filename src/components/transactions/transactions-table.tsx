import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable, type ResponsiveColumn } from '@/components/common'
import { TRANSACTION_COLUMNS } from './transactions-table.columns'
import { type TransactionRow } from './transactions.data'

interface TransactionsTableProps {
  rows: TransactionRow[]
  onView: (row: TransactionRow) => void
  className?: string
  columns?: ResponsiveColumn<TransactionRow>[]
}

export function TransactionsTable({
  rows,
  onView,
  className,
  columns = TRANSACTION_COLUMNS,
}: TransactionsTableProps) {
  return (
    <ResponsiveTable
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.id}
      fixedLayout
      minWidth={1000}
      className={className}
      actionClassName='w-[100px] whitespace-nowrap'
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

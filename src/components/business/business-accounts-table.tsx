import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable } from '@/components/common'
import { BUSINESS_ACCOUNTS_COLUMNS } from './business-accounts-table.columns'
import { type BusinessAccountRow } from '@/types/business'

interface BusinessAccountsTableProps {
  rows: BusinessAccountRow[]
  onView: (row: BusinessAccountRow) => void
  className?: string
}

export function BusinessAccountsTable({
  rows,
  onView,
  className,
}: BusinessAccountsTableProps) {
  return (
    <ResponsiveTable
      className={className}
      columns={BUSINESS_ACCOUNTS_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      minWidth={940}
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

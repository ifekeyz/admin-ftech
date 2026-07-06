import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable } from '@/components/common'
import { USER_COLUMNS } from './users-table.columns'
import { type UserRow } from './users.data'

interface UsersTableProps {
  rows: UserRow[]
  onView: (row: UserRow) => void
  className?: string
}

export function UsersTable({ rows, onView, className }: UsersTableProps) {
  return (
    <ResponsiveTable
      columns={USER_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      fixedLayout
      minWidth={1100}
      className={className}
      actionClassName='w-[120px] whitespace-nowrap'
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

import { ResponsiveTable } from '@/components/common'
import { ADMIN_COLUMNS } from './admin-users-table.columns'
import { type AdminRow } from './admin-users.data'

interface AdminUsersTableProps {
  rows: AdminRow[]
  onView: (row: AdminRow) => void
}

export function AdminUsersTable({ rows, onView }: AdminUsersTableProps) {
  return (
    <ResponsiveTable
      columns={ADMIN_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      renderActions={(row) => (
        <button
          type='button'
          onClick={() => onView(row)}
          className='font-medium text-foreground outline-none transition-colors hover:text-brand-600 focus-visible:text-brand-600'
        >
          View
        </button>
      )}
    />
  )
}

import { ResponsiveTable } from '@/components/common'
import { AUDIT_COLUMNS } from './audit-table.columns'
import { type AuditRow } from './audit-logs.data'

interface AuditTableProps {
  rows: AuditRow[]
  onView: (row: AuditRow) => void
}

export function AuditTable({ rows, onView }: AuditTableProps) {
  return (
    <ResponsiveTable
      columns={AUDIT_COLUMNS}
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

import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable } from '@/components/common'
import { CASE_COLUMNS } from './cases-table.columns'
import { type CaseRow } from './compliance.data'

interface CasesTableProps {
  rows: CaseRow[]
  onView: (row: CaseRow) => void
}

export function CasesTable({ rows, onView }: CasesTableProps) {
  return (
    <ResponsiveTable
      columns={CASE_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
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

import Eye2Icon from '@/assets/svgs/Eye2Icon'
import { ResponsiveTable } from '@/components/common'
import { FLAGGED_COLUMNS } from './flagged-table.columns'
import { type FlaggedRow } from './compliance.data'

interface FlaggedTableProps {
  rows: FlaggedRow[]
  onView: (row: FlaggedRow) => void
}

export function FlaggedTable({ rows, onView }: FlaggedTableProps) {
  return (
    <ResponsiveTable
      columns={FLAGGED_COLUMNS}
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
          View Case
        </button>
      )}
    />
  )
}

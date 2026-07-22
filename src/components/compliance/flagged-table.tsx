import { ResponsiveTable } from '@/components/common'
import { FLAGGED_COLUMNS } from './flagged-table.columns'
import { type FlaggedRow } from './flagged.mappers'

interface FlaggedTableProps {
  rows: FlaggedRow[]
  className?: string
}

export function FlaggedTable({ rows, className }: FlaggedTableProps) {
  return (
    <ResponsiveTable
      className={className}
      columns={FLAGGED_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      fixedLayout
      minWidth={930}
    />
  )
}

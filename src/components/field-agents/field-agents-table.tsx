import { ResponsiveTable } from '@/components/common'
import { FIELD_AGENT_COLUMNS } from './field-agents-table.columns'
import { type FieldAgentRow } from './field-agents.data'

interface FieldAgentsTableProps {
  rows: FieldAgentRow[]
  onView: (row: FieldAgentRow) => void
  className?: string
}

export function FieldAgentsTable({
  rows,
  onView,
  className,
}: FieldAgentsTableProps) {
  return (
    <ResponsiveTable
      columns={FIELD_AGENT_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      fixedLayout
      minWidth={1090}
      className={className}
      actionClassName='w-[90px] whitespace-nowrap'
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

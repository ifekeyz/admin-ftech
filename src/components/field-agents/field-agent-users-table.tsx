import { ResponsiveTable } from '@/components/common'
import { FIELD_AGENT_USER_COLUMNS } from './field-agent-users-table.columns'
import { type OnboardedUserRow } from './field-agents.data'

interface FieldAgentUsersTableProps {
  rows: OnboardedUserRow[]
  className?: string
  onReassign?: (row: OnboardedUserRow) => void
}

export function FieldAgentUsersTable({
  rows,
  className,
  onReassign,
}: FieldAgentUsersTableProps) {
  return (
    <ResponsiveTable
      columns={FIELD_AGENT_USER_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      fixedLayout
      minWidth={onReassign ? 1480 : 1390}
      className={className}
      actionClassName='w-[120px] whitespace-nowrap'
      renderActions={
        onReassign
          ? (row) => (
              <button
                type='button'
                onClick={() => onReassign(row)}
                className='font-medium text-navy-700 outline-none transition-colors hover:text-navy-600 focus-visible:text-navy-600'
              >
                Reassign
              </button>
            )
          : undefined
      }
    />
  )
}

import { ResponsiveTable } from '@/components/common'
import { FIELD_AGENT_USER_COLUMNS } from './field-agent-users-table.columns'
import { type OnboardedUserRow } from './field-agents.data'

interface FieldAgentUsersTableProps {
  rows: OnboardedUserRow[]
  className?: string
}

export function FieldAgentUsersTable({ rows, className }: FieldAgentUsersTableProps) {
  return (
    <ResponsiveTable
      columns={FIELD_AGENT_USER_COLUMNS}
      rows={rows}
      getRowKey={(r) => r.id}
      fixedLayout
      minWidth={1390}
      className={className}
    />
  )
}

import { type ResponsiveColumn, TruncateTooltip } from '@/components/common'
import { type FieldAgentRow } from './field-agents.data'

export const FIELD_AGENT_COLUMNS: ResponsiveColumn<FieldAgentRow>[] = [
  {
    key: 'name',
    header: 'Name',
    primary: true,
    headerClassName: 'w-[220px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.name} />,
  },
  {
    key: 'position',
    header: 'Position',
    headerClassName: 'w-[160px]',
    cellClassName: 'truncate',
    render: (r) => r.position,
  },
  {
    key: 'location',
    header: 'Location',
    collapsible: true,
    headerClassName: 'w-[220px]',
    cellClassName: 'truncate text-muted-foreground',
    render: (r) => <TruncateTooltip value={r.location} />,
  },
  {
    key: 'totalUsers',
    header: 'Total Users',
    headerClassName: 'w-[110px] whitespace-nowrap',
    render: (r) => r.totalUsers,
  },
  {
    key: 'safeHavenUsers',
    header: 'SafeHaven Users',
    collapsible: true,
    headerClassName: 'w-[140px] whitespace-nowrap',
    render: (r) => r.safeHavenUsers,
  },
  {
    key: 'pendingUsers',
    header: 'Pending',
    collapsible: true,
    headerClassName: 'w-[100px] whitespace-nowrap',
    render: (r) => r.pendingUsers,
  },
  {
    key: 'conversionRate',
    header: 'Conversion Rate',
    headerClassName: 'w-[140px] whitespace-nowrap',
    render: (r) => r.conversionRate,
  },
]

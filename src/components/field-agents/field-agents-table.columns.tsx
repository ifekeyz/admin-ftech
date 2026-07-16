import { type ResponsiveColumn } from '@/components/common'
import { type FieldAgentRow } from './field-agents.data'

export const FIELD_AGENT_COLUMNS: ResponsiveColumn<FieldAgentRow>[] = [
  { key: 'name', header: 'Name', primary: true, render: (r) => r.name },
  {
    key: 'position',
    header: 'Position',
    render: (r) => r.position,
  },
  {
    key: 'location',
    header: 'Location',
    collapsible: true,
    cellClassName: 'text-muted-foreground',
    render: (r) => r.location,
  },
  {
    key: 'totalUsers',
    header: 'Total Users',
    render: (r) => r.totalUsers,
  },
  {
    key: 'safeHavenUsers',
    header: 'SafeHaven Users',
    collapsible: true,
    render: (r) => r.safeHavenUsers,
  },
  {
    key: 'pendingUsers',
    header: 'Pending',
    collapsible: true,
    render: (r) => r.pendingUsers,
  },
  {
    key: 'conversionRate',
    header: 'Conversion Rate',
    render: (r) => r.conversionRate,
  },
]

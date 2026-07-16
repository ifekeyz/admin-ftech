import { type ResponsiveColumn } from '@/components/common'
import { AdminStatusText } from './admin-status-text'
import { ADMIN_ROLE_LABEL, type AdminRow } from './admin-users.data'

export const ADMIN_COLUMNS: ResponsiveColumn<AdminRow>[] = [
  { key: 'name', header: 'Name', primary: true, render: (r) => r.name },
  {
    key: 'email',
    header: 'Email',
    collapsible: true,
    cellClassName: 'text-muted-foreground',
    render: (r) => r.email,
  },
  { key: 'role', header: 'Role', render: (r) => ADMIN_ROLE_LABEL[r.role] },
  {
    key: 'status',
    header: 'Status',
    render: (r) => <AdminStatusText status={r.status} />,
  },
]

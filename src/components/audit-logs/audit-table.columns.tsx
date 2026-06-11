import { type ResponsiveColumn } from '@/components/common'
import { type AuditRow } from './audit-logs.data'

export const AUDIT_COLUMNS: ResponsiveColumn<AuditRow>[] = [
  {
    key: 'timestamp',
    header: 'Timestamp',
    collapsible: true,
    render: (r) => r.timestamp,
  },
  { key: 'user', header: 'User', primary: true, render: (r) => r.user },
  { key: 'action', header: 'Action', render: (r) => r.action },
  { key: 'module', header: 'Module', render: (r) => r.module },
]

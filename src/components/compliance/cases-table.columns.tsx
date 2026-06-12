import { type ResponsiveColumn } from '@/components/common'
import { type CaseRow } from './compliance.data'

export const CASE_COLUMNS: ResponsiveColumn<CaseRow>[] = [
  {
    key: 'caseId',
    header: 'Case ID',
    collapsible: true,
    render: (r) => r.caseId,
  },
  { key: 'ref', header: 'Ref', collapsible: true, render: (r) => r.ref },
  { key: 'user', header: 'User', primary: true, render: (r) => r.user },
  { key: 'status', header: 'Status', render: (r) => r.status },
  { key: 'assignedTo', header: 'Assigned To', render: (r) => r.assignedTo },
]

import { type ResponsiveColumn } from '@/components/common'
import { RiskLevelText } from './risk-level-text'
import { type FlaggedRow } from './compliance.data'

export const FLAGGED_COLUMNS: ResponsiveColumn<FlaggedRow>[] = [
  { key: 'ref', header: 'Ref', collapsible: true, render: (r) => r.ref },
  { key: 'user', header: 'User', primary: true, render: (r) => r.user },
  { key: 'amount', header: 'Amount', render: (r) => r.amount },
  {
    key: 'riskLevel',
    header: 'Risk Level',
    render: (r) => <RiskLevelText level={r.riskLevel} />,
  },
  { key: 'status', header: 'Status', render: (r) => r.status },
]

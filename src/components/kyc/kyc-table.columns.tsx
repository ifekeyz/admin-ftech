import { type ResponsiveColumn } from '@/components/common'
import { KycStatusText } from './kyc-status-text'
import { type KycRow } from './kyc.data'

export const KYC_COLUMNS: ResponsiveColumn<KycRow>[] = [
  { key: 'name', header: 'Name', primary: true, render: (r) => r.name },
  {
    key: 'submittedDate',
    header: 'Submitted Date',
    collapsible: true,
    render: (r) => r.submittedDate,
  },
  { key: 'tier', header: 'KYC Tier', render: (r) => r.tier },
  {
    key: 'status',
    header: 'Status',
    render: (r) => <KycStatusText status={r.status} />,
  },
]

import { type ResponsiveColumn, TruncateTooltip } from '@/components/common'
import { RegistrationStatusPill } from './registration-status-pill'
import { type BusinessRegistrationRow } from './registrations.data'

export const BUSINESS_COLUMNS: ResponsiveColumn<BusinessRegistrationRow>[] = [
  {
    key: 'businessName',
    header: 'Business Name',
    primary: true,
    headerClassName: 'w-[260px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.businessName} />,
  },
  {
    key: 'email',
    header: 'Email',
    collapsible: true,
    headerClassName: 'w-[280px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.email} />,
  },
  {
    key: 'createdAt',
    header: 'Submitted',
    collapsible: true,
    headerClassName: 'w-[160px] whitespace-nowrap',
    cellClassName: 'truncate whitespace-nowrap',
    render: (r) => r.createdAt,
  },
  {
    key: 'status',
    header: 'Status',
    headerClassName: 'w-[140px]',
    render: (r) => <RegistrationStatusPill status={r.status} />,
  },
]

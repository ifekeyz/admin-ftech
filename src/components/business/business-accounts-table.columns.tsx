import { type ResponsiveColumn } from '@/components/common'
import { KycBadge } from '@/components/users'
import { BusinessStatusBadge } from './business-status-badge'
import { BusinessNameLink } from './business-name-link'
import type { BusinessRow } from './business.mappers'

export const BUSINESS_ACCOUNTS_COLUMNS: ResponsiveColumn<BusinessRow>[] = [
  {
    key: 'businessName',
    header: 'Business name',
    primary: true,
    render: (r) => <BusinessNameLink row={r} />,
  },
  {
    key: 'ownerName',
    header: 'Owner',
    render: (r) => r.ownerName,
  },
  {
    key: 'email',
    header: 'Email',
    collapsible: true,
    render: (r) => r.email,
  },
  {
    key: 'phone',
    header: 'Phone',
    collapsible: true,
    render: (r) => r.phone,
  },
  {
    key: 'kyc',
    header: 'KYC status',
    collapsible: true,
    render: (r) => <KycBadge tier={r.kyc} />,
  },
  {
    key: 'balance',
    header: 'Balance',
    render: (r) => r.balance,
  },
  {
    key: 'active',
    header: 'Status',
    render: (r) => <BusinessStatusBadge active={r.active} />,
  },
]

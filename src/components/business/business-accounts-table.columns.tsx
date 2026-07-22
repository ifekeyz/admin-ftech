import { type ResponsiveColumn, TruncateTooltip } from '@/components/common'
import { KycBadge } from '@/components/users'
import { BusinessStatusBadge } from './business-status-badge'
import { BusinessNameLink } from './business-name-link'
import type { BusinessRow } from './business.mappers'

export const BUSINESS_ACCOUNTS_COLUMNS: ResponsiveColumn<BusinessRow>[] = [
  {
    key: 'businessName',
    header: 'Business name',
    primary: true,
    headerClassName: 'w-[240px]',
    cellClassName: 'truncate',
    render: (r) => <BusinessNameLink row={r} />,
  },
  {
    key: 'ownerName',
    header: 'Owner',
    headerClassName: 'w-[170px]',
    cellClassName: 'truncate',
    render: (r) => <TruncateTooltip value={r.ownerName} />,
  },
  {
    key: 'email',
    header: 'Email',
    collapsible: true,
    headerClassName: 'w-[240px]',
    cellClassName: 'truncate text-muted-foreground underline underline-offset-2',
    render: (r) => <TruncateTooltip value={r.email} />,
  },
  {
    key: 'kyc',
    header: 'KYC status',
    collapsible: true,
    headerClassName: 'w-[130px]',
    render: (r) => <KycBadge tier={r.kyc} />,
  },
  {
    key: 'balance',
    header: 'Balance',
    headerClassName: 'w-[150px] whitespace-nowrap',
    cellClassName: 'truncate font-bold whitespace-nowrap',
    render: (r) => r.balance,
  },
  {
    key: 'active',
    header: 'Status',
    headerClassName: 'w-[110px]',
    render: (r) => <BusinessStatusBadge active={r.active} />,
  },
]

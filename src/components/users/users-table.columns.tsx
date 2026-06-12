import { type ResponsiveColumn } from '@/components/common'
import { KycBadge } from './kyc-badge'
import { type UserRow } from './users.data'

export const USER_COLUMNS: ResponsiveColumn<UserRow>[] = [
  { key: 'name', header: 'Name', primary: true, render: (r) => r.name },
  {
    key: 'email',
    header: 'Email',
    collapsible: true,
    cellClassName: 'text-muted-foreground underline underline-offset-2',
    render: (r) => r.email,
  },
  { key: 'phone', header: 'Phone', collapsible: true, render: (r) => r.phone },
  { key: 'kyc', header: 'KYC', render: (r) => <KycBadge status={r.kyc} /> },
  {
    key: 'walletBalance',
    header: 'Wallet Balance',
    cellClassName: 'font-bold',
    render: (r) => r.walletBalance,
  },
]

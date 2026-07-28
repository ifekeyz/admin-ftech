import { Link } from 'react-router-dom'
import { type ResponsiveColumn } from '@/components/common'
import { KycBadge } from './kyc-badge'
import { type UserRow } from './users.data'

export const USER_COLUMNS: ResponsiveColumn<UserRow>[] = [
  {
    key: 'name',
    header: 'Name',
    primary: true,
    headerClassName: 'w-[220px]',
    cellClassName: 'truncate',
    render: (r) => (
      <Link
        to={`/users/${r.id}`}
        className='truncate font-semibold text-foreground underline-offset-2 outline-none hover:underline focus-visible:underline'
      >
        {r.name}
      </Link>
    ),
  },
  {
    key: 'email',
    header: 'Email',
    collapsible: true,
    headerClassName: 'w-[280px]',
    cellClassName: 'truncate text-muted-foreground underline underline-offset-2',
    render: (r) => r.email,
  },
  {
    key: 'phone',
    header: 'Phone',
    collapsible: true,
    headerClassName: 'w-[180px]',
    cellClassName: 'truncate',
    render: (r) => r.phone,
  },
  {
    key: 'kyc',
    header: 'KYC',
    headerClassName: 'w-[130px]',
    render: (r) => <KycBadge tier={r.kyc} />,
  },
  {
    key: 'walletBalance',
    header: 'Wallet Balance',
    headerClassName: 'w-[170px] whitespace-nowrap',
    cellClassName: 'truncate font-bold whitespace-nowrap',
    render: (r) => r.walletBalance,
  },
]

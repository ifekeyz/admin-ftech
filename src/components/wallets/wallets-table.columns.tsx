import { type ResponsiveColumn } from '@/components/common'
import { WalletStatusText } from './wallet-status-text'
import { type WalletRow } from './wallets.data'

export const WALLET_COLUMNS: ResponsiveColumn<WalletRow>[] = [
  {
    key: 'userId',
    header: 'User ID',
    collapsible: true,
    render: (r) => r.userId,
  },
  { key: 'name', header: 'Name', primary: true, render: (r) => r.name },
  { key: 'available', header: 'Available', render: (r) => r.available },
  {
    key: 'ledger',
    header: 'Ledger',
    collapsible: true,
    render: (r) => r.ledger,
  },
  {
    key: 'status',
    header: 'Status',
    render: (r) => <WalletStatusText status={r.status} />,
  },
]

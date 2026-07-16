export type WalletStatus = 'Active' | 'Frozen'

export interface DebitAccountOption {
  value: string
  label: string
}

export const DEBIT_ACCOUNT_OPTIONS: DebitAccountOption[] = [
  { value: '0111296956', label: 'Treasury — NGN (0111296956)' },
  { value: '0111296957', label: 'Settlement — NGN (0111296957)' },
]

export interface WalletRow {
  id: string
  userId: string
  name: string
  available: string
  ledger: string
  status: WalletStatus
}

export type WalletTxnType = 'Credit' | 'Debit'
export type WalletTxnStatus = 'Successful' | 'Pending' | 'Failed'

export interface WalletTransaction {
  id: string
  date: string
  type: WalletTxnType
  amount: string
  status: WalletTxnStatus
}

export interface WalletDetail {
  id: string
  name: string
  userId: string
  available: string
  ledger: string
  status: WalletStatus
  transactions: WalletTransaction[]
}

export const WALLETS: WalletRow[] = [
  {
    id: '1',
    userId: 'ID256',
    name: 'John Doe',
    available: '₦120,000',
    ledger: '₦120,000',
    status: 'Active',
  },
  {
    id: '2',
    userId: 'ID243',
    name: 'Aisha Bello',
    available: '₦70,000',
    ledger: '₦70,000',
    status: 'Frozen',
  },
  {
    id: '3',
    userId: 'ID256',
    name: 'John Doe',
    available: '₦0',
    ledger: '₦0',
    status: 'Active',
  },
  {
    id: '4',
    userId: 'ID256',
    name: 'John Doe',
    available: '₦120,000',
    ledger: '₦120,000',
    status: 'Active',
  },
  {
    id: '5',
    userId: 'ID256',
    name: 'John Doe',
    available: '₦0',
    ledger: '₦0',
    status: 'Active',
  },
  {
    id: '6',
    userId: 'ID256',
    name: 'John Doe',
    available: '₦120,000',
    ledger: '₦120,000',
    status: 'Active',
  },
  {
    id: '7',
    userId: 'ID243',
    name: 'Aisha Bello',
    available: '₦70,000',
    ledger: '₦70,000',
    status: 'Frozen',
  },
]

export const WALLETS_TOTAL = 234
export const WALLETS_PAGE_SIZE = 6

export function getWalletDetail(row: WalletRow): WalletDetail {
  return {
    id: row.id,
    name: row.name,
    userId: '29384756',
    available: row.available,
    ledger: row.ledger,
    status: row.status,
    transactions: [
      {
        id: 't1',
        date: '12 Mar',
        type: 'Credit',
        amount: '₦20,000',
        status: 'Successful',
      },
      {
        id: 't2',
        date: '11 Mar',
        type: 'Debit',
        amount: '₦2,000',
        status: 'Pending',
      },
      {
        id: 't3',
        date: '10 Mar',
        type: 'Credit',
        amount: '₦2,000',
        status: 'Failed',
      },
    ],
  }
}

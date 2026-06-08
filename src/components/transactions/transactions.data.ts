export type TxnStatus = 'Successful' | 'Failed' | 'Pending'

export interface TransactionRow {
  id: string
  reference: string
  user: string
  amount: string
  channel: string
  status: TxnStatus
  date: string
}

export interface TransactionDetail {
  id: string
  reference: string
  amount: string
  fees: string
  vat: string
  netAmount: string
  channel: string
  status: TxnStatus
  timestamp: string
  providerResponse: string
}

export const TXN_STATUSES = ['Successful', 'Failed', 'Pending'] as const
export const TXN_CHANNELS = ['Transfer', 'Airtime', 'Bill Payment'] as const
export const EXPORT_FORMATS = ['CSV', 'Excel', 'PDF'] as const

export const TRANSACTIONS: TransactionRow[] = [
  {
    id: '1',
    reference: 'TXN12345',
    user: 'John Doe',
    amount: '₦20,000',
    channel: 'Transfer',
    status: 'Successful',
    date: '12 Mar 2026',
  },
  {
    id: '2',
    reference: 'TXN12345',
    user: 'Aisha Bello',
    amount: '₦5,000',
    channel: 'Airtime',
    status: 'Failed',
    date: '12 Mar 2026',
  },
  {
    id: '3',
    reference: 'TXN12345',
    user: 'John Doe',
    amount: '₦20,000',
    channel: 'Transfer',
    status: 'Pending',
    date: '12 Mar 2026',
  },
  {
    id: '4',
    reference: 'TXN12345',
    user: 'Aisha Bello',
    amount: '₦5,000',
    channel: 'Airtime',
    status: 'Failed',
    date: '12 Mar 2026',
  },
  {
    id: '5',
    reference: 'TXN12345',
    user: 'John Doe',
    amount: '₦20,000',
    channel: 'Transfer',
    status: 'Pending',
    date: '12 Mar 2026',
  },
  {
    id: '6',
    reference: 'TXN12345',
    user: 'John Doe',
    amount: '₦20,000',
    channel: 'Transfer',
    status: 'Successful',
    date: '12 Mar 2026',
  },
  {
    id: '7',
    reference: 'TXN12345',
    user: 'John Doe',
    amount: '₦20,000',
    channel: 'Transfer',
    status: 'Successful',
    date: '12 Mar 2026',
  },
]

export const TRANSACTIONS_TOTAL = 234
export const TRANSACTIONS_PAGE_SIZE = 6

export function getTransactionDetail(row: TransactionRow): TransactionDetail {
  return {
    id: row.id,
    reference: row.reference,
    amount: '₦20,000',
    fees: '₦100',
    vat: '₦7.50',
    netAmount: '₦19,892.50',
    channel: 'Bank Transfer',
    status: 'Successful',
    timestamp: '12 Mar 2026, 10:45 AM',
    providerResponse: 'Transaction completed successfully',
  }
}

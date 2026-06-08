export type KycStatus = 'Verified' | 'Pending' | 'Rejected'

export interface UserRow {
  id: string
  name: string
  email: string
  phone: string
  kyc: KycStatus
  walletBalance: string
}

export interface LinkedDevice {
  id: string
  name: string
  lastSeen: string
}

export type TransactionStatus = 'Successful' | 'Failed' | 'Pending'

export interface UserTransaction {
  id: string
  date: string
  type: string
  amount: string
  status: TransactionStatus
}

export interface UserDetail {
  id: string
  name: string
  initials: string
  locked: boolean
  personal: {
    email: string
    phone: string
    bvn: string
    nin: string
  }
  kyc: {
    status: KycStatus
    tier: string
  }
  wallet: {
    available: string
    ledger: string
  }
  devices: LinkedDevice[]
  transactions: UserTransaction[]
}

export const USERS: UserRow[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@gmail.com',
    phone: '08012345678',
    kyc: 'Verified',
    walletBalance: '₦120,000',
  },
  {
    id: '2',
    name: 'Aisha Bello',
    email: 'aisha@gmail.com',
    phone: '08012345678',
    kyc: 'Pending',
    walletBalance: '₦70,000',
  },
  {
    id: '3',
    name: 'John Doe',
    email: 'john@gmail.com',
    phone: '08012345678',
    kyc: 'Verified',
    walletBalance: '₦120,000',
  },
  {
    id: '4',
    name: 'Musa Ade',
    email: 'musa@gmail.com',
    phone: '08012345678',
    kyc: 'Rejected',
    walletBalance: '₦70,000',
  },
  {
    id: '5',
    name: 'Aisha Bello',
    email: 'aisha@gmail.com',
    phone: '08012345678',
    kyc: 'Pending',
    walletBalance: '₦70,000',
  },
  {
    id: '6',
    name: 'John Doe',
    email: 'john@gmail.com',
    phone: '08012345678',
    kyc: 'Verified',
    walletBalance: '₦120,000',
  },
  {
    id: '7',
    name: 'Musa Ade',
    email: 'musa@gmail.com',
    phone: '08012345678',
    kyc: 'Rejected',
    walletBalance: '₦70,000',
  },
]

export const USERS_TOTAL = 234
export const USERS_PAGE_SIZE = 6

function initialsOf(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

/**
 * Build a demo detail record for a row. Locked accounts (demo: rejected KYC)
 * surface the "account locked" banner in the drawer.
 */
export function getUserDetail(row: UserRow): UserDetail {
  return {
    id: row.id,
    name: row.name,
    initials: initialsOf(row.name),
    locked: row.kyc === 'Rejected',
    personal: {
      email: 'john@mail.com',
      phone: row.phone,
      bvn: '********1234',
      nin: '********5678',
    },
    kyc: {
      status: row.kyc,
      tier: 'Tier 2',
    },
    wallet: {
      available: row.walletBalance,
      ledger: row.walletBalance,
    },
    devices: [
      { id: 'd1', name: 'iPhone 13', lastSeen: 'Today' },
      { id: 'd2', name: 'Samsung A52', lastSeen: '2 days ago' },
    ],
    transactions: [
      {
        id: 't1',
        date: '12 Mar',
        type: 'Transfer',
        amount: '₦20,000',
        status: 'Successful',
      },
      {
        id: 't2',
        date: '11 Mar',
        type: 'Airtime',
        amount: '₦2,000',
        status: 'Failed',
      },
    ],
  }
}

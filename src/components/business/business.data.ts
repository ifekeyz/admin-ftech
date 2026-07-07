import type {
  BusinessAccountRow,
  BusinessDetail,
  Director,
  KycChecklistItem,
  WalletBalance,
} from '@/types/business'
import type { Transaction, TransactionUser } from '@/types/transaction'

export const BUSINESS_ACCOUNTS: BusinessAccountRow[] = [
  {
    id: 'BIZ-1001',
    businessName: 'GreenMart Retail Ltd',
    accountNumber: '0123456789',
    regType: 'ltd_rc',
    kycStage: 'tier3',
    walletsHeld: ['NGN', 'USD'],
    risk: 'Low',
    status: 'active',
  },
  {
    id: 'BIZ-1002',
    businessName: 'Bright Foods Ent.',
    accountNumber: '0987654321',
    regType: 'enterprise',
    kycStage: 'none',
    walletsHeld: ['NGN'],
    risk: 'Medium',
    status: 'under_review',
  },
  {
    id: 'BIZ-1003',
    businessName: 'Sahara Logistics Ltd',
    accountNumber: '0456789123',
    regType: 'ltd_rc',
    kycStage: 'tier3',
    walletsHeld: ['NGN', 'USD', 'GBP', 'EUR'],
    risk: 'Low',
    status: 'active',
  },
  {
    id: 'BIZ-1004',
    businessName: 'Kola Ventures',
    accountNumber: '0234567891',
    regType: 'sole_prop',
    kycStage: 'tier2',
    walletsHeld: ['NGN', 'USD'],
    risk: 'High',
    status: 'pnd_active',
  },
]

export const BUSINESS_TOTAL = 46
export const BUSINESS_PAGE_SIZE = 4

interface BusinessExtras {
  details: BusinessDetail['details']
  kycChecklist: KycChecklistItem[]
  directors: Director[]
  wallets: WalletBalance[]
  transactions: Transaction[]
}

function businessUser(
  id: string,
  businessName: string,
  email: string,
): TransactionUser {
  return {
    _id: id,
    email,
    kycStage: 'tier3',
    isVerified: true,
    isCompleted: true,
    phoneNumber: '—',
    fullName: businessName,
  }
}

function txn(
  user: TransactionUser,
  fields: Pick<
    Transaction,
    | 'transactionId'
    | 'transactionType'
    | 'status'
    | 'amount'
    | 'dateOfTransaction'
    | 'reference'
    | 'description'
  >,
): Transaction {
  return {
    ...fields,
    userId: user._id,
    user,
    flagIssue: fields.status === 'failed',
    dispute: { note: '' },
  }
}

const BUSINESS_EXTRAS: Record<string, BusinessExtras> = {
  'BIZ-1001': {
    details: {
      legalName: 'GreenMart Retail Limited',
      tradingName: 'GreenMart',
      rcNumber: 'RC-1442310',
      businessType: 'Private company limited by shares',
      industry: 'Retail / FMCG',
      tin: '20481123-0001',
      incorporationDate: '14 Aug 2021',
      registeredAddress: '12 Admiralty Way, Lekki, Lagos',
      primaryAccountNumber: '0123456789',
      onboardedAt: '03 Jan 2026',
    },
    kycChecklist: [
      { item: 'KYC tier', detail: 'Tier 3 (full)' },
      {
        item: 'CAC certificate of incorporation',
        detail: 'Verified · 05 Jan 2026',
      },
      { item: 'Memorandum & status report', detail: 'Verified' },
      { item: 'TIN verification', detail: 'Verified' },
      { item: 'Proof of address', detail: 'Verified' },
      { item: 'Directors screened', detail: '2 of 2' },
      { item: 'AML / sanctions / PEP screening', detail: 'Clear' },
      {
        item: 'Last review · next review',
        detail: '05 Jan 2026 · 05 Jan 2027',
      },
    ],
    directors: [
      {
        name: 'Chidi Okonkwo',
        role: 'Director / signatory',
        bvn: '••••3321',
        nin: '••••9080',
        shareholding: '60%',
        isPep: false,
        verification: 'Verified',
      },
      {
        name: 'Ada Okonkwo',
        role: 'Director',
        bvn: '••••7742',
        shareholding: '40%',
        isPep: false,
        verification: 'Verified',
      },
    ],
    wallets: [
      {
        currency: 'NGN',
        ledgerBalance: '₦4,120,000',
        availableBalance: '₦4,120,000',
        holdsLien: '—',
        pndStatus: 'none',
        accountStatus: 'active',
        hasHold: false,
        lastMovement: '29 Jun 14:02',
      },
      {
        currency: 'USD',
        availableBalance: '$8,600',
        ledgerBalance: '$8,600',
        holdsLien: '—',
        pndStatus: 'none',
        accountStatus: 'active',
        hasHold: false,
        lastMovement: '28 Jun 09:10',
      },
    ],
    transactions: (() => {
      const user = businessUser(
        'BIZ-1001',
        'GreenMart Retail Ltd',
        'ops@greenmart.com',
      )
      return [
        txn(user, {
          transactionId: 'TX-90211',
          transactionType: 'Card POS',
          status: 'success',
          amount: 12500,
          dateOfTransaction: '2026-06-29T14:02:00Z',
          reference: 'TX-90211',
          description: 'POS purchase at ShopRite Lekki',
        }),
        txn(user, {
          transactionId: 'TX-90209',
          transactionType: 'Airtime Purchase',
          status: 'success',
          amount: 5000,
          dateOfTransaction: '2026-06-29T11:15:00Z',
          reference: 'TX-90209',
          description: 'Airtime — MTN 080•••',
        }),
        txn(user, {
          transactionId: 'TX-90208',
          transactionType: 'Electricity Bill',
          status: 'failed',
          amount: 20000,
          dateOfTransaction: '2026-06-29T10:03:00Z',
          reference: 'TX-90208',
          description: 'Electricity — IKEDC (biller returned no token)',
        }),
        txn(user, {
          transactionId: 'TX-90206',
          transactionType: 'Card (International)',
          status: 'success',
          amount: 120,
          dateOfTransaction: '2026-06-28T09:10:00Z',
          reference: 'TX-90206',
          description: 'Card purchase — AWS',
        }),
      ]
    })(),
  },
  'BIZ-1002': {
    details: {
      legalName: 'Bright Foods Enterprise',
      tradingName: 'Bright Foods',
      rcNumber: 'BN-2209914',
      businessType: 'Enterprise (business name)',
      industry: 'Food & Beverage',
      tin: '20492207-0001',
      incorporationDate: '02 Mar 2023',
      registeredAddress: '48 Allen Avenue, Ikeja, Lagos',
      primaryAccountNumber: '0987654321',
      onboardedAt: '18 May 2026',
    },
    kycChecklist: [
      { item: 'KYC tier', detail: 'Pending' },
      { item: 'CAC certificate of incorporation', detail: 'Pending review' },
      { item: 'Memorandum & status report', detail: 'Pending' },
      { item: 'TIN verification', detail: 'Verified' },
      { item: 'Proof of address', detail: 'Verified' },
      { item: 'Directors screened', detail: '1 of 2' },
      { item: 'AML / sanctions / PEP screening', detail: 'In progress' },
    ],
    directors: [
      {
        name: 'Femi Bright',
        role: 'Proprietor',
        bvn: '••••1120',
        shareholding: '100%',
        isPep: false,
        verification: 'Pending',
      },
    ],
    wallets: [
      {
        currency: 'NGN',
        ledgerBalance: '₦620,000',
        availableBalance: '₦620,000',
        holdsLien: '—',
        pndStatus: 'none',
        accountStatus: 'active',
        hasHold: false,
        lastMovement: '27 Jun 08:15',
      },
    ],
    transactions: (() => {
      const user = businessUser(
        'BIZ-1002',
        'Bright Foods Ent.',
        'accounts@brightfoods.com',
      )
      return [
        txn(user, {
          transactionId: 'TX-88410',
          transactionType: 'Transfer In',
          status: 'success',
          amount: 620000,
          dateOfTransaction: '2026-06-27T08:15:00Z',
          reference: 'TX-88410',
          description: 'Inbound transfer from GTBank',
        }),
      ]
    })(),
  },
  'BIZ-1003': {
    details: {
      legalName: 'Sahara Logistics Limited',
      tradingName: 'Sahara Logistics',
      rcNumber: 'RC-987231',
      businessType: 'Private company limited by shares',
      industry: 'Logistics & Freight',
      tin: '20477012-0001',
      incorporationDate: '09 Nov 2019',
      registeredAddress: '5 Trade Fair Complex, Badagry Expressway, Lagos',
      primaryAccountNumber: '0456789123',
      onboardedAt: '11 Feb 2025',
    },
    kycChecklist: [
      { item: 'KYC tier', detail: 'Tier 3 (full)' },
      {
        item: 'CAC certificate of incorporation',
        detail: 'Verified · 20 Feb 2025',
      },
      { item: 'Memorandum & status report', detail: 'Verified' },
      { item: 'TIN verification', detail: 'Verified' },
      { item: 'Proof of address', detail: 'Verified' },
      { item: 'Directors screened', detail: '3 of 3' },
      { item: 'AML / sanctions / PEP screening', detail: 'Clear' },
      {
        item: 'Last review · next review',
        detail: '20 Feb 2026 · 20 Feb 2027',
      },
    ],
    directors: [
      {
        name: 'Ibrahim Suleiman',
        role: 'Managing Director',
        bvn: '••••4410',
        nin: '••••2201',
        shareholding: '45%',
        isPep: false,
        verification: 'Verified',
      },
      {
        name: 'Grace Adeyemi',
        role: 'Director',
        bvn: '••••8842',
        shareholding: '35%',
        isPep: false,
        verification: 'Verified',
      },
      {
        name: 'Tunde Bakare',
        role: 'Director',
        bvn: '••••1183',
        shareholding: '20%',
        isPep: true,
        verification: 'Verified',
      },
    ],
    wallets: [
      {
        currency: 'NGN',
        ledgerBalance: '₦18,240,000',
        availableBalance: '₦16,240,000',
        holdsLien: '₦2,000,000 lien',
        pndStatus: 'partial',
        accountStatus: 'active',
        hasHold: false,
        lastMovement: '29 Jun 13:10',
      },
      {
        currency: 'USD',
        ledgerBalance: '$42,000',
        availableBalance: '$42,000',
        holdsLien: '—',
        pndStatus: 'none',
        accountStatus: 'active',
        hasHold: false,
        lastMovement: '29 Jun 08:00',
      },
      {
        currency: 'GBP',
        ledgerBalance: '£9,500',
        availableBalance: '£9,500',
        holdsLien: '—',
        pndStatus: 'none',
        accountStatus: 'active',
        hasHold: false,
        lastMovement: '27 Jun 2026',
      },
      {
        currency: 'EUR',
        ledgerBalance: '€6,200',
        availableBalance: '€6,200',
        holdsLien: '—',
        pndStatus: 'none',
        accountStatus: 'active',
        hasHold: false,
        lastMovement: '26 Jun 2026',
      },
    ],
    transactions: (() => {
      const user = businessUser(
        'BIZ-1003',
        'Sahara Logistics Ltd',
        'finance@saharalogistics.com',
      )
      return [
        txn(user, {
          transactionId: 'TX-90210',
          transactionType: 'Transfer In',
          status: 'success',
          amount: 2000000,
          dateOfTransaction: '2026-06-29T12:40:00Z',
          reference: 'TX-90210',
          description: 'Inbound transfer',
        }),
        txn(user, {
          transactionId: 'TX-90207',
          transactionType: 'FX Conversion',
          status: 'success',
          amount: 500,
          dateOfTransaction: '2026-06-28T16:22:00Z',
          reference: 'TX-90207',
          description: 'Internal FX — NGN to USD',
        }),
      ]
    })(),
  },
  'BIZ-1004': {
    details: {
      legalName: 'Kola Ventures',
      tradingName: 'Kola Ventures',
      rcNumber: 'BN-1120044',
      businessType: 'Sole proprietorship',
      industry: 'General Merchandise',
      tin: '20455310-0001',
      incorporationDate: '30 Jun 2022',
      registeredAddress: '9 Adeola Odeku Street, Victoria Island, Lagos',
      primaryAccountNumber: '0234567891',
      onboardedAt: '14 Sep 2025',
    },
    kycChecklist: [
      { item: 'KYC tier', detail: 'Tier 2' },
      {
        item: 'CAC certificate of incorporation',
        detail: 'Verified · 20 Sep 2025',
      },
      { item: 'TIN verification', detail: 'Verified' },
      { item: 'Proof of address', detail: 'Verified' },
      { item: 'Directors screened', detail: '1 of 1' },
      { item: 'AML / sanctions / PEP screening', detail: 'Flagged — see PND' },
    ],
    directors: [
      {
        name: 'Kola Adewale',
        role: 'Proprietor',
        bvn: '••••5567',
        shareholding: '100%',
        isPep: false,
        verification: 'Verified',
      },
    ],
    wallets: [
      {
        currency: 'NGN',
        ledgerBalance: '₦1,450,000',
        availableBalance: '₦0',
        holdsLien: '₦1,450,000 lien',
        pndStatus: 'full',
        accountStatus: 'active',
        hasHold: false,
        lastMovement: '29 Jun 14:03',
      },
      {
        currency: 'USD',
        ledgerBalance: '$2,100',
        availableBalance: '$2,100',
        holdsLien: '—',
        pndStatus: 'none',
        accountStatus: 'active',
        hasHold: false,
        lastMovement: '25 Jun 10:00',
      },
    ],
    transactions: (() => {
      const user = businessUser(
        'BIZ-1004',
        'Kola Ventures',
        'kola@kolaventures.com',
      )
      return [
        txn(user, {
          transactionId: 'TX-90333',
          transactionType: 'Airtime Purchase',
          status: 'failed',
          amount: 1000,
          dateOfTransaction: '2026-06-29T14:03:00Z',
          reference: 'TX-90333',
          description: 'Airtime — MTN 0803••• (flagged, velocity)',
        }),
      ]
    })(),
  },
}

export function getBusinessDetail(row: BusinessAccountRow): BusinessDetail {
  const extras = BUSINESS_EXTRAS[row.id]
  return {
    ...row,
    details: extras?.details ?? {
      legalName: row.businessName,
      tradingName: row.businessName,
      rcNumber: '—',
      businessType: '—',
      industry: '—',
      tin: '—',
      incorporationDate: '—',
      registeredAddress: '—',
      primaryAccountNumber: row.accountNumber,
      onboardedAt: '—',
    },
    kycChecklist: extras?.kycChecklist ?? [],
    directors: extras?.directors ?? [],
    wallets: extras?.wallets ?? [],
    transactions: extras?.transactions ?? [],
  }
}

export function getBusinessById(id: string): BusinessDetail | null {
  const row = BUSINESS_ACCOUNTS.find((b) => b.id === id)
  return row ? getBusinessDetail(row) : null
}

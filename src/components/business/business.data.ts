import type {
  BusinessAccountRow,
  BusinessDetail,
  BusinessTransactionRow,
  Director,
  KycChecklistItem,
  WalletBalance,
} from '@/types/business'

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
  transactions: BusinessTransactionRow[]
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
        lastMovement: '29 Jun 14:02',
      },
      {
        currency: 'USD',
        availableBalance: '$8,600',
        ledgerBalance: '$8,600',
        holdsLien: '—',
        pndStatus: 'none',
        lastMovement: '28 Jun 09:10',
      },
    ],
    transactions: [
      {
        id: 'TX-90211',
        dateTime: '29 Jun 14:02',
        type: 'debit',
        channel: 'Card POS',
        amount: '12,500',
        currency: 'NGN',
        counterparty: 'ShopRite Lekki',
        status: 'success',
      },
      {
        id: 'TX-90209',
        dateTime: '29 Jun 11:15',
        type: 'vas',
        channel: 'Airtime',
        amount: '5,000',
        currency: 'NGN',
        counterparty: 'MTN 080•••',
        status: 'success',
      },
      {
        id: 'TX-90208',
        dateTime: '29 Jun 10:03',
        type: 'vas',
        channel: 'Electricity',
        amount: '20,000',
        currency: 'NGN',
        counterparty: 'IKEDC',
        status: 'failed',
      },
      {
        id: 'TX-90206',
        dateTime: '28 Jun 09:10',
        type: 'debit',
        channel: 'Card (intl)',
        amount: '120',
        currency: 'USD',
        counterparty: 'AWS',
        status: 'success',
      },
    ],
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
        lastMovement: '27 Jun 08:15',
      },
    ],
    transactions: [
      {
        id: 'TX-88410',
        dateTime: '27 Jun 08:15',
        type: 'credit',
        channel: 'Transfer in',
        amount: '620,000',
        currency: 'NGN',
        counterparty: 'GTBank',
        status: 'success',
      },
    ],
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
        lastMovement: '29 Jun 13:10',
      },
      {
        currency: 'USD',
        ledgerBalance: '$42,000',
        availableBalance: '$42,000',
        holdsLien: '—',
        pndStatus: 'none',
        lastMovement: '29 Jun 08:00',
      },
      {
        currency: 'GBP',
        ledgerBalance: '£9,500',
        availableBalance: '£9,500',
        holdsLien: '—',
        pndStatus: 'none',
        lastMovement: '27 Jun 2026',
      },
      {
        currency: 'EUR',
        ledgerBalance: '€6,200',
        availableBalance: '€6,200',
        holdsLien: '—',
        pndStatus: 'none',
        lastMovement: '26 Jun 2026',
      },
    ],
    transactions: [
      {
        id: 'TX-90210',
        dateTime: '29 Jun 12:40',
        type: 'credit',
        channel: 'Transfer in',
        amount: '2,000,000',
        currency: 'NGN',
        counterparty: 'Sahara Logistics',
        status: 'success',
      },
      {
        id: 'TX-90207',
        dateTime: '28 Jun 16:22',
        type: 'other',
        channel: 'FX NGN→USD',
        amount: '500',
        currency: 'USD',
        counterparty: 'Internal FX',
        status: 'success',
      },
    ],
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
        lastMovement: '29 Jun 14:03',
      },
      {
        currency: 'USD',
        ledgerBalance: '$2,100',
        availableBalance: '$2,100',
        holdsLien: '—',
        pndStatus: 'none',
        lastMovement: '25 Jun 10:00',
      },
    ],
    transactions: [
      {
        id: 'TX-90333',
        dateTime: '29 Jun 14:03',
        type: 'vas',
        channel: 'Airtime',
        amount: '1,000',
        currency: 'NGN',
        counterparty: 'MTN 0803•••',
        status: 'failed',
      },
    ],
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

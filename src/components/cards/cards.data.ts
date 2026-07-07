import type { CardRow, CardDetail, CardActivityEvent } from '@/types/card'

export const CARDS: CardRow[] = [
  {
    id: 'CARD-4821',
    maskedPan: '•••• 4821',
    scheme: 'Verve',
    cardholder: 'Chidi Okonkwo',
    ownerId: 'USR-2201',
    ownerType: 'individual',
    currency: 'naira',
    form: 'virtual',
    linkedWallet: 'NGN wallet',
    status: 'active',
    issuedAt: '12 Mar 2026',
    expiry: '03/29',
    lastActivity: '29 Jun 14:02 · auth',
  },
  {
    id: 'CARD-7735',
    maskedPan: '•••• 7735',
    scheme: 'Mastercard',
    cardholder: 'Chidi Okonkwo',
    ownerId: 'USR-2201',
    ownerType: 'individual',
    currency: 'dollar',
    form: 'physical',
    linkedWallet: 'USD wallet',
    status: 'active',
    issuedAt: '05 Feb 2026',
    expiry: '02/29',
    lastActivity: '28 Jun 09:10 · purchase',
  },
  {
    id: 'CARD-1180',
    maskedPan: '•••• 1180',
    scheme: 'Verve',
    cardholder: 'Aisha Bello',
    ownerId: 'USR-3390',
    ownerType: 'individual',
    currency: 'naira',
    form: 'physical',
    linkedWallet: 'NGN wallet',
    status: 'frozen',
    issuedAt: '20 Jan 2026',
    expiry: '01/29',
    lastActivity: '27 Jun 18:44 · decline',
  },
  {
    id: 'CARD-9902',
    maskedPan: '•••• 9902',
    scheme: 'Visa',
    cardholder: 'Tunde Ade',
    ownerId: 'USR-4471',
    ownerType: 'individual',
    currency: 'dollar',
    form: 'virtual',
    linkedWallet: 'USD wallet',
    status: 'blocked',
    issuedAt: '11 Dec 2025',
    expiry: '12/28',
    lastActivity: '25 Jun 22:05 · blocked',
  },
  {
    id: 'CARD-3320',
    maskedPan: '•••• 3320',
    scheme: 'Verve',
    cardholder: 'GreenMart Ltd',
    ownerId: 'BIZ-1001',
    ownerType: 'business',
    currency: 'naira',
    form: 'virtual',
    linkedWallet: 'NGN wallet',
    status: 'active',
    issuedAt: '01 Apr 2026',
    expiry: '04/29',
    lastActivity: '29 Jun 11:20 · auth',
  },
]

export const CARDS_TOTAL = 128
export const CARDS_PAGE_SIZE = 5

const OWNER_DIRECTORY: Record<string, CardDetail['owner']> = {
  'Chidi Okonkwo': {
    id: 'USR-2201',
    name: 'Chidi Okonkwo',
    type: 'individual',
    kycTier: 'Tier 3',
    phone: '08031234321',
    email: 'c.okonkwo@gmail.com',
  },
  'Aisha Bello': {
    id: 'USR-3390',
    name: 'Aisha Bello',
    type: 'individual',
    kycTier: 'Tier 2',
    phone: '07061112118',
    email: 'a.bello@gmail.com',
  },
  'Tunde Ade': {
    id: 'USR-4471',
    name: 'Tunde Ade',
    type: 'individual',
    kycTier: 'Tier 1',
    phone: '08141567990',
    email: 't.ade@gmail.com',
  },
  'GreenMart Ltd': {
    id: 'BIZ-1001',
    name: 'GreenMart Retail Ltd',
    type: 'business',
    kycTier: 'Tier 3',
    phone: '01234455332',
    email: 'ops@greenmart.com',
  },
}

export function getCardDetail(row: CardRow): CardDetail {
  return {
    ...row,
    owner: OWNER_DIRECTORY[row.cardholder] ?? {
      id: 'USR-0000',
      name: row.cardholder,
      type: row.ownerType,
      kycTier: 'Tier 1',
      phone: '—',
      email: '—',
    },
    limits: {
      perTransaction: row.currency === 'naira' ? '₦200,000' : '$1,000',
      daily: row.currency === 'naira' ? '₦500,000' : '$3,000',
      monthly: row.currency === 'naira' ? '₦3,000,000' : '$15,000',
      channels: { atm: true, pos: true, web: true, international: false },
    },
    tokenized: row.form === 'virtual',
    tokenizationChannels:
      row.form === 'virtual' ? ['Apple Pay', 'Google Pay'] : [],
  }
}

export const CARD_ACTIVITY: Record<string, CardActivityEvent[]> = {
  'CARD-4821': [
    {
      id: 'AUTH-55120',
      timestamp: '29 Jun 14:02:11',
      event: 'Authorization',
      amount: '₦12,500',
      channel: 'POS — ShopRite Lekki',
      result: 'approved',
      actor: 'System',
      ref: 'AUTH-55120',
    },
    {
      id: '3DS-1',
      timestamp: '29 Jun 14:02:09',
      event: '3DS challenge',
      amount: '—',
      channel: 'e-commerce — Jumia',
      result: 'success',
      actor: 'System',
      ref: '—',
    },
    {
      id: 'ADJ-2210',
      timestamp: '28 Jun 08:30:00',
      event: 'Limit change',
      amount: 'daily ₦200k → ₦500k',
      channel: 'Console',
      result: 'applied',
      actor: 'Ada / chk: Bola',
      ref: 'ADJ-2210',
    },
    {
      id: 'AUTH-55001',
      timestamp: '27 Jun 20:15:33',
      event: 'Authorization',
      amount: '₦80,000',
      channel: 'ATM — GTB',
      result: 'declined',
      actor: 'System',
      ref: 'AUTH-55001',
    },
    {
      id: 'ISSUE-1',
      timestamp: '20 Jan 2026 09:12',
      event: 'Card issued',
      amount: '—',
      channel: 'Virtual',
      result: 'success',
      actor: 'System',
      ref: '—',
    },
  ],
}

export function getCardActivity(cardId: string): CardActivityEvent[] {
  return CARD_ACTIVITY[cardId] ?? []
}

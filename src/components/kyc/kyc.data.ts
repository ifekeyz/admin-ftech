export const KYC_TABS = [
  'Pending',
  'Under Review',
  'Approved',
  'Rejected',
  'Escalated',
] as const

export type KycTab = (typeof KYC_TABS)[number]

export type KycTier = 'Tier 1' | 'Tier 2'

export interface KycRow {
  id: string
  name: string
  submittedDate: string
  tier: KycTier
  status: KycTab
}

export interface KycDocument {
  id: string
  label: string
  image?: string
}

export interface KycDetail {
  id: string
  name: string
  initials: string
  dob: string
  phone: string
  status: KycTab
  tier: KycTier
  documents: KycDocument[]
}

export const REJECT_REASONS = [
  'Document unclear or unreadable',
  'Details do not match records',
  'Expired identification document',
  'Suspected fraudulent submission',
  'Incomplete documentation',
  'Other',
] as const

export const KYC_TOTAL = 234
export const KYC_PAGE_SIZE = 6

export function getRowsForTab(tab: KycTab): KycRow[] {
  return Array.from({ length: 7 }, (_, i) => ({
    id: `${tab}-${i + 1}`,
    name: 'John Doe',
    submittedDate: '12 Mar 2026',
    tier: i % 2 === 0 ? 'Tier 2' : 'Tier 1',
    status: tab,
  }))
}

function initialsOf(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function getKycDetail(row: KycRow): KycDetail {
  return {
    id: row.id,
    name: row.name,
    initials: initialsOf(row.name),

    dob: '12 Jan 1995',
    phone: '08012345678',

    status: row.status,
    tier: row.tier,
    documents: [
      {
        id: 'd1',
        label: 'ID Document',
        image: '/assets/images/demo-id.jpg',
      },
      { id: 'd2', label: 'BVN/NIN Data' },
      { id: 'd3', label: 'BVN/NIN Data' },
    ],
  }
}

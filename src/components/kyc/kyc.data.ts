import type { KycDocumentStatus } from '@/types/kyc'
import type { ViewableDocument } from '@/components/common'

export const KYC_TABS = [
  'Pending',
  'Under Review',
  'Approved',
  'Rejected',
  'Escalated',
] as const

export type KycTab = (typeof KYC_TABS)[number]

export const KYC_STATUS_TO_TAB: Record<KycDocumentStatus, KycTab> = {
  pending: 'Pending',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
  escalated: 'Escalated',
}

export interface KycRow {
  id: string
  name: string
  submittedDate: string
  tier: string
  status: KycTab
}

export type KycDocument = ViewableDocument

export interface KycDetail {
  id: string
  name: string
  initials: string
  dob: string | null
  phone: string | null
  tier: string
  submittedDate: string
  status: KycTab
  documentType: string
  documentUrl: string
  documents: KycDocument[]
  reasonNotVerified: string | null
}

export const REJECT_REASONS = [
  'Document unclear or unreadable',
  'Details do not match records',
  'Expired identification document',
  'Suspected fraudulent submission',
  'Incomplete documentation',
  'Other',
] as const

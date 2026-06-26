import { getInitials, formatFullDate, formatSlug } from '@/lib/utils'
import type { KycDocumentItem } from '@/types/kyc'
import type { KycRow, KycDetail, KycTab, KycDocument } from './kyc.data'
import { KYC_STATUS_TO_TAB } from './kyc.data'
import { tierLabel } from '@/components/users/users.mappers'

function fullName(doc: KycDocumentItem): string {
  const { firstName = '', lastName = '' } = doc.userId.basicInfo ?? {}
  return [firstName, lastName].filter(Boolean).join(' ') || doc.userId.email
}

export function mapKycDocumentToRow(doc: KycDocumentItem): KycRow {
  return {
    id: doc._id,
    name: fullName(doc),
    submittedDate: formatFullDate(doc.submittedAt),
    tier: tierLabel(doc.userId.kycStage),
    status: KYC_STATUS_TO_TAB[doc.status] ?? 'Pending',
  }
}

export function mapKycDocumentToDetail(doc: KycDocumentItem): KycDetail {
  const name = fullName(doc)

  const kycDocument: KycDocument = {
    id: doc._id,
    label: formatSlug(doc.documentType),
    image: doc.documentUrl,
  }

  return {
    id: doc._id,
    name,
    initials: getInitials(name),
    dob: null,
    phone: doc.userId.basicInfo?.phoneNumber ?? null,
    tier: tierLabel(doc.userId.kycStage),
    submittedDate: formatFullDate(doc.submittedAt),
    status: KYC_STATUS_TO_TAB[doc.status] ?? 'Pending',
    documentType: formatSlug(doc.documentType),
    documentUrl: doc.documentUrl,
    documents: [kycDocument],
    reasonNotVerified: doc.reasonNotVerified,
  }
}

export function tabToApiStatus(tab: KycTab): string {
  const map: Record<KycTab, string> = {
    Pending: 'pending',
    'Under Review': 'under_review',
    Approved: 'approved',
    Rejected: 'rejected',
    Escalated: 'escalated',
  }
  return map[tab]
}

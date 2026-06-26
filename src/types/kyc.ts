import type { KycStage } from './user'

export type KycDocumentStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'under_review'
  | 'escalated'

export interface KycDocumentUserBasicInfo {
  phoneNumber?: string
  firstName?: string
  lastName?: string
  nin?: string
  bvn?: string
}

export interface KycDocumentUser {
  _id: string
  email: string
  kycStage: KycStage
  basicInfo?: KycDocumentUserBasicInfo
  kycDocument?: {
    submitted: boolean
    verified: boolean
    documentType: string
  }
  accountType?: string
}

export interface KycDocumentItem {
  _id: string
  userId: KycDocumentUser
  documentType: string
  documentUrl: string
  status: KycDocumentStatus
  isValid: boolean
  reasonNotVerified: string | null
  reviewedBy: string | null
  reviewedAt: string | null
  submittedAt: string
}

export interface ReviewKycResult {
  documentId: string
  status: KycDocumentStatus
  isValid: boolean
  reasonNotVerified: string | null
  reviewedAt: string
}

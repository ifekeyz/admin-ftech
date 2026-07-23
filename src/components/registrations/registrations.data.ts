import type { ViewableDocument } from '@/components/common'

export const REGISTRATIONS_PAGE_SIZE = 20
export const REGISTRATIONS_MIN_SEARCH_LENGTH = 2

export type RegistrationDocument = ViewableDocument

export interface RegistrationStatusInfo {
  isPayment: boolean
  isCompleted: boolean
}

export interface CacRegistrationRow {
  id: string
  businessName: string
  email: string
  createdAt: string
  status: RegistrationStatusInfo
}

export interface CacRegistrationDetail {
  id: string
  businessName: string
  initials: string
  status: RegistrationStatusInfo
  referenceNumber: string
  amountPaid: string
  createdAt: string
  businessInfo: { label: string; value: string }[]
  ownerInfo: { label: string; value: string }[]
  documents: RegistrationDocument[]
}

export interface BusinessRegistrationRow {
  id: string
  businessName: string
  email: string
  createdAt: string
  status: RegistrationStatusInfo
}

export interface BusinessRegistrationDetail {
  id: string
  businessName: string
  initials: string
  status: RegistrationStatusInfo
  referenceNumber: string
  amountPaid: string
  createdAt: string
  businessInfo: { label: string; value: string }[]
  ownerInfo: { label: string; value: string }[]
  documents: RegistrationDocument[]
}

export interface CompanyRegistrationRow {
  id: string
  companyName: string
  email: string
  createdAt: string
  status: RegistrationStatusInfo
}

export interface CompanyRegistrationDetail {
  id: string
  companyName: string
  initials: string
  status: RegistrationStatusInfo
  referenceNumber: string
  amountPaid: string
  createdAt: string
  addressInfo: { label: string; value: string }[]
  businessInfo: { label: string; value: string }[]
  documents: RegistrationDocument[]
}

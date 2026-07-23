import { DASH, getInitials, formatFullDate, formatNaira } from '@/lib/utils'
import type {
  BusinessRegistration,
  CacRegistration,
  CompanyRegistration,
} from '@/types/registrations'
import type {
  BusinessRegistrationDetail,
  BusinessRegistrationRow,
  CacRegistrationDetail,
  CacRegistrationRow,
  CompanyRegistrationDetail,
  CompanyRegistrationRow,
} from './registrations.data'

export function mapCacRegistrationToRow(
  item: CacRegistration
): CacRegistrationRow {
  return {
    id: item._id,
    businessName: item.businessInformation.proposedBusinessName?.trim() || DASH,
    email: item.ownerInformation.email?.trim() || DASH,
    createdAt: formatFullDate(item.createdAt),
    status: { isPayment: item.isPayment, isCompleted: item.isCompleted },
  }
}

export function mapCacRegistrationToDetail(
  item: CacRegistration
): CacRegistrationDetail {
  const { businessInformation: b, ownerInformation: o } = item
  return {
    id: item._id,
    businessName: b.proposedBusinessName?.trim() || DASH,
    initials: getInitials(b.proposedBusinessName),
    status: { isPayment: item.isPayment, isCompleted: item.isCompleted },
    referenceNumber: DASH,
    amountPaid: DASH,
    createdAt: formatFullDate(item.createdAt),
    businessInfo: [
      { label: 'Business Type:', value: b.businessType?.trim() || DASH },
      { label: 'Business Email:', value: b.businessEmail?.trim() || DASH },
      {
        label: 'Business Phone:',
        value: b.businessPhoneNumber?.trim() || DASH,
      },
      {
        label: 'Business Address:',
        value: b.businessAddress?.trim() || DASH,
      },
      {
        label: 'Nature of Business:',
        value: b.natureOfBusiness?.trim() || DASH,
      },
    ],
    ownerInfo: [
      { label: 'Full Name:', value: o.fullName?.trim() || DASH },
      { label: 'Phone:', value: o.phoneNumber?.trim() || DASH },
      { label: 'Email:', value: o.email?.trim() || DASH },
      { label: 'Nationality:', value: o.nationality?.trim() || DASH },
      { label: 'Valid ID Type:', value: o.validIdType?.trim() || DASH },
    ],
    documents: [
      { id: 'validId', label: 'Valid ID', image: o.validIdUrl },
      { id: 'passport', label: 'Passport Photo', image: o.passportUrl },
    ],
  }
}

export function mapBusinessRegistrationToRow(
  item: BusinessRegistration
): BusinessRegistrationRow {
  return {
    id: item._id,
    businessName: item.businessInformation.proposedBusinessName?.trim() || DASH,
    email: item.ownerInformation.email?.trim() || DASH,
    createdAt: formatFullDate(item.createdAt),
    status: { isPayment: item.isPayment, isCompleted: item.isCompleted },
  }
}

export function mapBusinessRegistrationToDetail(
  item: BusinessRegistration
): BusinessRegistrationDetail {
  const { businessInformation: b, ownerInformation: o } = item
  return {
    id: item._id,
    businessName: b.proposedBusinessName?.trim() || DASH,
    initials: getInitials(b.proposedBusinessName),
    status: { isPayment: item.isPayment, isCompleted: item.isCompleted },
    referenceNumber: item.referenceNumber?.trim() || DASH,
    amountPaid: formatNaira(item.amountPaid),
    createdAt: formatFullDate(item.createdAt),
    businessInfo: [
      {
        label: 'Alt. Business Name:',
        value: b.proposedBusinessName2?.trim() || DASH,
      },
      { label: 'Business Type:', value: b.businessType?.trim() || DASH },
      { label: 'Business Email:', value: b.businessEmail?.trim() || DASH },
      {
        label: 'Business Phone:',
        value: b.businessPhoneNumber?.trim() || DASH,
      },
      {
        label: 'Business Address:',
        value: b.businessAddress?.trim() || DASH,
      },
      {
        label: 'Nature of Business:',
        value: b.natureOfBusiness?.trim() || DASH,
      },
    ],
    ownerInfo: [
      { label: 'Full Name:', value: o.fullName?.trim() || DASH },
      { label: 'Phone:', value: o.phoneNumber?.trim() || DASH },
      { label: 'Email:', value: o.email?.trim() || DASH },
      { label: 'Date of Birth:', value: o.dob?.trim() || DASH },
      { label: 'Gender:', value: o.gender?.trim() || DASH },
      { label: 'Nationality:', value: o.nationality?.trim() || DASH },
      { label: 'Home Address:', value: o.homeAddress?.trim() || DASH },
      { label: 'Valid ID Type:', value: o.validIdType?.trim() || DASH },
    ],
    documents: [
      { id: 'idCard', label: 'ID Card', image: b.idCard },
      { id: 'signature', label: 'Signature', image: b.signature },
      {
        id: 'businessPassport',
        label: 'Passport Photo',
        image: b.passportPhotograpy,
      },
      { id: 'validId', label: "Owner's Valid ID", image: o.validIdUrl },
      {
        id: 'ownerPassport',
        label: "Owner's Passport Photo",
        image: o.passportUrl,
      },
    ],
  }
}

export function mapCompanyRegistrationToRow(
  item: CompanyRegistration
): CompanyRegistrationRow {
  return {
    id: item._id,
    companyName: item.natureOfBusiness.proposedCompanyName1?.trim() || DASH,
    email: item.companyAddress.companyEmail?.trim() || DASH,
    createdAt: formatFullDate(item.createdAt),
    status: { isPayment: item.isPayment, isCompleted: item.isCompleted },
  }
}

export function mapCompanyRegistrationToDetail(
  item: CompanyRegistration
): CompanyRegistrationDetail {
  const { companyAddress: a, natureOfBusiness: n, document: d } = item
  return {
    id: item._id,
    companyName: n.proposedCompanyName1?.trim() || DASH,
    initials: getInitials(n.proposedCompanyName1),
    status: { isPayment: item.isPayment, isCompleted: item.isCompleted },
    referenceNumber: item.referenceNumber?.trim() || DASH,
    amountPaid: DASH,
    createdAt: formatFullDate(item.createdAt),
    addressInfo: [
      { label: 'Company Email:', value: a.companyEmail?.trim() || DASH },
      { label: 'State:', value: a.state?.trim() || DASH },
      { label: 'LGA:', value: a.lga?.trim() || DASH },
      { label: 'City:', value: a.city?.trim() || DASH },
      { label: 'Street:', value: a.streetName?.trim() || DASH },
      { label: 'House Number:', value: a.houseNumber?.trim() || DASH },
    ],
    businessInfo: [
      {
        label: 'Proposed Name 1:',
        value: n.proposedCompanyName1?.trim() || DASH,
      },
      {
        label: 'Proposed Name 2:',
        value: n.proposedCompanyName2?.trim() || DASH,
      },
      { label: 'Share Capital:', value: n.amountToShare?.trim() || DASH },
      {
        label: 'Object of Memorandum:',
        value: n.objectOfMemorandum?.trim() || DASH,
      },
    ],
    documents: [
      { id: 'idCard', label: 'ID Card', image: d.idCard },
      { id: 'signature', label: 'Signature', image: d.signature },
      { id: 'passport', label: 'Passport Photo', image: d.passportPhotograpy },
    ],
  }
}

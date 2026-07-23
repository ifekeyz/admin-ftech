export interface CacBusinessInformation {
  proposedBusinessName: string
  businessType: string
  businessEmail: string
  businessAddress: string
  businessPhoneNumber: string
  natureOfBusiness: string
}

export interface CacOwnerInformation {
  fullName: string
  phoneNumber: string
  email: string
  nationality: string
  validIdUrl: string
  validIdType: string
  passportUrl: string
}

export interface CacRegistration {
  _id: string
  businessInformation: CacBusinessInformation
  ownerInformation: CacOwnerInformation
  isPayment: boolean
  isCompleted: boolean
  createdAt: string
  updatedAt: string
}

export interface BusinessRegistrationBusinessInformation {
  proposedBusinessName: string
  proposedBusinessName2: string
  businessType: string
  businessEmail: string
  businessAddress: string
  businessPhoneNumber: string
  natureOfBusiness: string
  idCard: string
  idCardType: string
  signature: string
  passportPhotograpy: string
}

export interface BusinessRegistrationOwnerInformation {
  fullName: string
  phoneNumber: string
  email: string
  nationality: string
  validIdUrl: string
  validIdType: string
  passportUrl: string
  dob: string
  gender: string
  homeAddress: string
}

export interface BusinessRegistration {
  _id: string
  userId: string
  referenceNumber: string
  businessInformation: BusinessRegistrationBusinessInformation
  ownerInformation: BusinessRegistrationOwnerInformation
  isPayment: boolean
  amountPaid: number
  isCompleted: boolean
  createdAt: string
  updatedAt: string
}

export interface CompanyAddress {
  state: string
  lga: string
  city: string
  houseNumber: string
  streetName: string
  companyEmail: string
}

export interface CompanyNatureOfBusiness {
  amountToShare: string
  proposedCompanyName1: string
  proposedCompanyName2: string
  objectOfMemorandum: string
}

export interface CompanyDocument {
  idCard: string
  idCardType: string
  signature: string
  passportPhotograpy: string
}

export interface CompanyRegistration {
  _id: string
  userId?: string
  referenceNumber?: string
  isPayment: boolean
  isCompleted: boolean
  companyAddress: CompanyAddress
  natureOfBusiness: CompanyNatureOfBusiness
  document: CompanyDocument
  createdAt: string
  updatedAt: string
}

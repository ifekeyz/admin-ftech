export interface RegisterStateManagerPayload {
  fullName: string
  email: string
  phoneNumber: string
  state: string
  lga: string
}

export interface RegisterStateManagerOtpResult {
  message: string
  existingStaff: boolean
}

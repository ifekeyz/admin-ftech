export interface RegisterStateManagerPayload {
  fullName: string
  email: string
  phoneNumber: string
  state: string
  lga: string
}

export interface RegisterStateManagerOtpResult {
  message: string
  /** True when the email already belongs to a staff member. */
  existingStaff: boolean
}

export interface VerifyStateManagerPayload {
  email: string
  code: string
}

export interface RegisteredStateManager {
  id: string
  fullName: string
  email: string
  accountManagerIdentity: string
  state: string
}

export interface VerifyStateManagerResult {
  message: string
  manager: RegisteredStateManager | null
}

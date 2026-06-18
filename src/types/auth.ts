import type { Admin } from './admin'

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginChallenge {
  needVerification: boolean
  email: string
}

export interface VerifyOtpPayload {
  email: string
  code: string
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface VerifyOtpResponse {
  token: string
  refreshToken: string
  admin: Admin
}

export interface ResendOtpPayload {
  email: string
}

export interface RefreshTokenPayload {
  refreshToken: string
}

export interface RefreshTokenResponse {
  token: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface ResetPasswordPayload {
  email: string
  code: string
  newPassword: string
}

export interface ChangePasswordRequestPayload {
  currentPassword: string
}

export interface ChangePasswordConfirmPayload {
  code: string
  newPassword: string
}

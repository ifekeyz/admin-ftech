import client from '@/api/client'
import type { Admin } from '@/types/admin'
import type {
  ChangePasswordConfirmPayload,
  ChangePasswordRequestPayload,
  ForgotPasswordPayload,
  LoginChallenge,
  LoginPayload,
  ResendOtpPayload,
  ResetPasswordPayload,
  VerifyOtpPayload,
  VerifyOtpResponse,
} from '@/types/auth'

export const authApi = {
  login: (payload: LoginPayload) =>
    client.post<never, LoginChallenge>('/login', payload),

  verifyOtp: (payload: VerifyOtpPayload) =>
    client.post<never, VerifyOtpResponse>('/login/verify-otp', payload),

  resendOtp: (payload: ResendOtpPayload) =>
    client.post<never, null>('/login/resend-otp', payload),
  me: () => client.get<never, Admin>('/me'),

  forgotPassword: (payload: ForgotPasswordPayload) =>
    client.post<never, null>('/forgot-password', payload),

  resetPassword: (payload: ResetPasswordPayload) =>
    client.post<never, null>('/reset-password', payload),

  changePasswordRequest: (payload: ChangePasswordRequestPayload) =>
    client.post<never, null>('/change-password/request', payload),

  changePasswordConfirm: (payload: ChangePasswordConfirmPayload) =>
    client.post<never, null>('/change-password/confirm', payload),
}

import { envelopeClient } from '@/api/client'
import type {
  RegisteredStateManager,
  RegisterStateManagerOtpResult,
  RegisterStateManagerPayload,
  VerifyStateManagerPayload,
  VerifyStateManagerResult,
} from '@/types/state-manager'

interface RequestOtpResponse {
  success: boolean
  message: string
  existingStaff?: boolean
}

interface VerifyOtpResponse {
  success: boolean
  message: string
  data?: RegisteredStateManager
}

export const stateManagersApi = {
  requestRegistrationOtp: async (
    payload: RegisterStateManagerPayload,
  ): Promise<RegisterStateManagerOtpResult> => {
    const res = await envelopeClient.post<never, RequestOtpResponse>(
      '/staff/state-manager/register/request-otp',
      payload,
    )
    return { message: res.message, existingStaff: Boolean(res.existingStaff) }
  },

  verifyRegistrationOtp: async (
    payload: VerifyStateManagerPayload,
  ): Promise<VerifyStateManagerResult> => {
    const res = await envelopeClient.post<never, VerifyOtpResponse>(
      '/staff/state-manager/register/verify-otp',
      payload,
    )
    return { message: res.message, manager: res.data ?? null }
  },
}

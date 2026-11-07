import { envelopeClient } from '@/api/client'
import type {
  RegisterStateManagerOtpResult,
  RegisterStateManagerPayload,
} from '@/types/state-manager'

interface RequestOtpResponse {
  success: boolean
  message: string
  existingStaff?: boolean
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
}

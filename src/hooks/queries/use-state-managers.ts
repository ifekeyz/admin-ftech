import { useMutation } from '@tanstack/react-query'
import { stateManagersApi } from '@/api/endpoints/state-managers'

export function useRequestStateManagerOtp() {
  return useMutation({
    mutationFn: stateManagersApi.requestRegistrationOtp,
  })
}

export function useVerifyStateManagerOtp() {
  return useMutation({
    mutationFn: stateManagersApi.verifyRegistrationOtp,
  })
}

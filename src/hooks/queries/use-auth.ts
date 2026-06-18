import { useEffect } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { authApi } from '@/api/endpoints/auth'
import { queryKeys } from '@/api/query-keys'
import { useAuthStore } from '@/stores/auth.store'

export function useLogin() {
  return useMutation({
    mutationFn: authApi.login,
  })
}

export function useVerifyOtp() {
  const setSession = useAuthStore((s) => s.setSession)

  return useMutation({
    mutationFn: authApi.verifyOtp,
    onSuccess: (data) => {
      setSession(
        { accessToken: data.token, refreshToken: data.refreshToken },
        data.admin
      )
    },
  })
}

export function useResendOtp() {
  return useMutation({
    mutationFn: authApi.resendOtp,
  })
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: authApi.forgotPassword,
  })
}

export function useResetPassword() {
  return useMutation({
    mutationFn: authApi.resetPassword,
  })
}

export function useRequestPasswordChangeOtp() {
  return useMutation({
    mutationFn: authApi.requestPasswordChangeOtp,
  })
}

export function useChangePassword() {
  return useMutation({
    mutationFn: authApi.changePassword,
  })
}

export function useSession() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const setAdmin = useAuthStore((s) => s.setAdmin)

  const query = useQuery({
    queryKey: queryKeys.auth.me(),
    queryFn: authApi.me,
    enabled: Boolean(accessToken),
    retry: false,
  })

  useEffect(() => {
    if (query.data) setAdmin(query.data)
  }, [query.data, setAdmin])

  return query
}

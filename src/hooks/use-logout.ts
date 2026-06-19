import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/auth.store'
import { queryClient } from '@/providers/query-provider'

export function useLogout() {
  const navigate = useNavigate()
  const clearSession = useAuthStore((s) => s.clearSession)

  return () => {
    clearSession()
    queryClient.clear()
    navigate('/login', { replace: true })
  }
}

import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/stores/auth.store'

interface FromState {
  from?: { pathname?: string }
}

const AUTH_PATHS = [
  '/login',
  '/verify-otp',
  '/forgot-password',
  '/reset-password',
]

export function GuestRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const location = useLocation()

  if (isAuthenticated) {
    const from = (location.state as FromState | null)?.from?.pathname
    const to = from && !AUTH_PATHS.includes(from) ? from : '/'
    return <Navigate to={to} replace />
  }

  return <Outlet />
}

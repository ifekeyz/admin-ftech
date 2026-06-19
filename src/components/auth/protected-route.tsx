import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/stores/auth.store'
import { useSession } from '@/hooks'
import { LoadingState } from '@/components/common'

function FullPageLoader() {
  return (
    <div className='grid min-h-screen place-items-center'>
      <LoadingState label='Verifying your session…' />
    </div>
  )
}

export function ProtectedRoute() {
  const accessToken = useAuthStore((s) => s.accessToken)
  const admin = useAuthStore((s) => s.admin)
  const location = useLocation()

  const { isLoading, isError } = useSession()

  if (!accessToken) {
    return <Navigate to='/login' replace state={{ from: location }} />
  }

  if (admin) {
    return <Outlet />
  }

  if (isLoading) {
    return <FullPageLoader />
  }

  if (isError) {
    return <Navigate to='/login' replace state={{ from: location }} />
  }

  return <FullPageLoader />
}

import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { AuthLayout, AuthHeading, VerifyOtpForm } from '@/components/auth'

interface VerifyOtpLocationState {
  email?: string
}

export default function VerifyOtpPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const email = (location.state as VerifyOtpLocationState | null)?.email

  if (!email) {
    return <Navigate to='/login' replace />
  }

  return (
    <>
      <Helmet>
        <title>Verify Your Identity · Dasamonie</title>
      </Helmet>

      <AuthLayout>
        <AuthHeading
          title='Verify Your Identity'
          subtitle={`Enter the one-time passcode sent to ${email} to continue.`}
        />
        <VerifyOtpForm
          email={email}
          onVerified={() => navigate('/', { replace: true })}
        />
      </AuthLayout>
    </>
  )
}

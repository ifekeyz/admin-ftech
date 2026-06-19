import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  AuthLayout,
  AuthHeading,
  LoginForm,
  AccountLockedDialog,
  SessionExpiringDialog,
} from '@/components/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const preview = searchParams.get('preview')
  const [locked, setLocked] = useState(preview === 'locked')
  const [sessionExpiring, setSessionExpiring] = useState(preview === 'session')

  return (
    <>
      <Helmet>
        <title>Admin Login · Dasamonie</title>
      </Helmet>

      <AuthLayout>
        <AuthHeading
          title='Admin Login'
          subtitle='Enter your email and password to access the Dasamonie admin platform.'
        />
        <LoginForm
          onSuccess={(email) =>
            navigate('/verify-otp', { state: { email } })
          }
          onLocked={() => setLocked(true)}
        />
      </AuthLayout>

      <AccountLockedDialog open={locked} onOpenChange={setLocked} />
      <SessionExpiringDialog
        open={sessionExpiring}
        onOpenChange={setSessionExpiring}
        onStayLoggedIn={() => setSessionExpiring(false)}
      />
    </>
  )
}

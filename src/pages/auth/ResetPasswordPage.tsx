import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { AuthLayout, AuthHeading, ResetPasswordForm } from '@/components/auth'
import { useFeedbackStore } from '@/stores/feedback.store'

interface ResetPasswordLocationState {
  email?: string
}

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const showSuccess = useFeedbackStore((s) => s.showSuccess)
  const email = (location.state as ResetPasswordLocationState | null)?.email

  if (!email) {
    return <Navigate to='/forgot-password' replace />
  }

  const handleSuccess = () => {
    showSuccess({
      title: 'Password reset',
      message:
        'Your password has been reset. Please log in with your new password.',
      actionLabel: 'Back to login',
      onAction: () => navigate('/login', { replace: true }),
    })
  }

  return (
    <>
      <Helmet>
        <title>Reset Password · Dasamonie</title>
      </Helmet>

      <AuthLayout>
        <AuthHeading
          title='Reset Password'
          subtitle={`Enter the code sent to ${email} and choose a new password.`}
        />
        <ResetPasswordForm email={email} onSuccess={handleSuccess} />
        <p className='mt-6 text-center text-sm font-medium text-muted-foreground'>
          <Link
            to='/login'
            className='font-semibold text-brand-600 outline-none transition-colors hover:text-brand-700'
          >
            Back to login
          </Link>
        </p>
      </AuthLayout>
    </>
  )
}

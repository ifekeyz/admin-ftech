import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { AuthLayout, AuthHeading, ForgotPasswordForm } from '@/components/auth'

export default function ForgotPasswordPage() {
  const navigate = useNavigate()

  return (
    <>
      <Helmet>
        <title>Forgot Password · Dasamonie</title>
      </Helmet>

      <AuthLayout>
        <AuthHeading
          title='Forgot Password'
          subtitle='Enter your email address and we’ll send you a code to reset your password.'
        />
        <ForgotPasswordForm
          onSuccess={(email) =>
            navigate('/reset-password', { state: { email } })
          }
        />
        <p className='mt-6 text-center text-sm font-medium text-muted-foreground'>
          Remember your password?{' '}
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

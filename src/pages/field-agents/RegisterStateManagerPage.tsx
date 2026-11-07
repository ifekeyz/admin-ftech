import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader, useRequestStateManagerOtp } from '@/hooks'
import {
  RegisterStateManagerForm,
  STATE_MANAGER_VERIFY_PATH,
  VerificationSentPanel,
  type RegisterStateManagerValues,
} from '@/components/state-managers'
import { AFFILIATE_APP_URL } from '@/lib/constants'

interface SentState {
  values: RegisterStateManagerValues
  existingStaff: boolean
}

function buildVerifyLink(email: string): string | null {
  if (!AFFILIATE_APP_URL) return null
  return `${AFFILIATE_APP_URL}${STATE_MANAGER_VERIFY_PATH}?email=${encodeURIComponent(email)}`
}

export default function RegisterStateManagerPage() {
  usePageHeader(
    'Register State Manager',
    'Send a new State Manager a verification code to create their account',
  )

  const [sent, setSent] = useState<SentState | null>(null)
  const requestOtp = useRequestStateManagerOtp()
  const resendOtp = useRequestStateManagerOtp()

  const submit = (values: RegisterStateManagerValues) => {
    requestOtp.mutate(values, {
      onSuccess: (result) =>
        setSent({ values, existingStaff: result.existingStaff }),
    })
  }

  const resend = () => {
    if (!sent) return
    resendOtp.mutate(sent.values, {
      onSuccess: (result) =>
        setSent({ values: sent.values, existingStaff: result.existingStaff }),
    })
  }

  const reset = () => {
    setSent(null)
    requestOtp.reset()
    resendOtp.reset()
  }

  return (
    <>
      <Helmet>
        <title>Register State Manager · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col rounded-[12px] bg-card p-5 sm:p-6'>
        <div className='w-full max-w-[860px]'>
          {sent ? (
            <VerificationSentPanel
              email={sent.values.email}
              existingStaff={sent.existingStaff}
              verifyLink={buildVerifyLink(sent.values.email)}
              onResend={resend}
              isResending={resendOtp.isPending}
              resendError={resendOtp.error}
              onReset={reset}
            />
          ) : (
            <RegisterStateManagerForm
              onSubmit={submit}
              isSubmitting={requestOtp.isPending}
              error={requestOtp.error}
            />
          )}
        </div>
      </div>
    </>
  )
}

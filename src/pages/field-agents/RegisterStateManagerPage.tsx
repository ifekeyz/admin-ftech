import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import {
  usePageHeader,
  useRequestStateManagerOtp,
  useVerifyStateManagerOtp,
} from '@/hooks'
import {
  RegisterStateManagerForm,
  StateManagerCreatedPanel,
  VerifyStateManagerPanel,
  type RegisterStateManagerValues,
} from '@/components/state-managers'
import type { RegisteredStateManager } from '@/types/state-manager'

interface SentState {
  values: RegisterStateManagerValues
  existingStaff: boolean
}

export default function RegisterStateManagerPage() {
  usePageHeader(
    'Register State Manager',
    'Create a State Manager account by verifying the code sent to their email',
  )

  const [sent, setSent] = useState<SentState | null>(null)
  const [created, setCreated] = useState<{
    manager: RegisteredStateManager | null
    email: string
  } | null>(null)

  const requestOtp = useRequestStateManagerOtp()
  const resendOtp = useRequestStateManagerOtp()
  const verifyOtp = useVerifyStateManagerOtp()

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

  const verify = (code: string) => {
    if (!sent) return
    const email = sent.values.email
    verifyOtp.mutate(
      { email, code },
      {
        onSuccess: (result) => {
          setCreated({ manager: result.manager, email })
          setSent(null)
        },
      },
    )
  }

  const reset = () => {
    setSent(null)
    setCreated(null)
    requestOtp.reset()
    resendOtp.reset()
    verifyOtp.reset()
  }

  return (
    <>
      <Helmet>
        <title>Register State Manager · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col rounded-[12px] bg-card p-5 sm:p-6'>
        <div className='w-full max-w-[860px]'>
          {created ? (
            <StateManagerCreatedPanel
              manager={created.manager}
              email={created.email}
              onReset={reset}
            />
          ) : sent ? (
            <VerifyStateManagerPanel
              email={sent.values.email}
              existingStaff={sent.existingStaff}
              onVerify={verify}
              isVerifying={verifyOtp.isPending}
              verifyError={verifyOtp.error}
              onResend={resend}
              isResending={resendOtp.isPending}
              resendError={resendOtp.error}
              onStartOver={reset}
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

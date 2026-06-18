import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Loader2 } from 'lucide-react'
import { AuthField } from './auth-field'
import { PasswordField } from './password-field'
import {
  changePasswordSchema,
  otpCodeSchema,
  type ChangePasswordValues,
  type OtpCodeValues,
} from './auth.schemas'
import { InlineError } from '@/components/common'
import { getApiMessage } from '@/lib/api-error'
import { useChangePassword, useRequestPasswordChangeOtp } from '@/hooks'
import { useAuthStore } from '@/stores/auth.store'
import { useFeedbackStore } from '@/stores/feedback.store'

const RESEND_COOLDOWN_SECONDS = 30

function isOtpError(error: unknown): boolean {
  return /otp|code/i.test(getApiMessage(error, ''))
}

const pillButton =
  'inline-flex items-center justify-center gap-2 rounded-full bg-navy-700 px-8 py-3 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:cursor-not-allowed disabled:opacity-60'

export function ChangePasswordForm() {
  const email = useAuthStore((s) => s.admin?.email)
  const requestOtp = useRequestPasswordChangeOtp()
  const change = useChangePassword()
  const showSuccess = useFeedbackStore((s) => s.showSuccess)

  const [step, setStep] = useState<1 | 2>(1)
  const [code, setCode] = useState<string | null>(null)
  const [cooldown, setCooldown] = useState(0)

  const [otpStepError, setOtpStepError] = useState<unknown>(null)

  const codeForm = useForm<OtpCodeValues>({
    resolver: zodResolver(otpCodeSchema),
    defaultValues: { code: '' },
  })

  const passwordForm = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  useEffect(() => {
    if (cooldown <= 0) return
    const id = setInterval(() => setCooldown((s) => s - 1), 1000)
    return () => clearInterval(id)
  }, [cooldown])

  const codeSent = cooldown > 0 || requestOtp.isSuccess

  const resetAll = () => {
    codeForm.reset()
    passwordForm.reset()
    requestOtp.reset()
    setCode(null)
    setCooldown(0)
    setOtpStepError(null)
    setStep(1)
  }

  const onSendCode = async () => {
    setOtpStepError(null)
    try {
      await requestOtp.mutateAsync()
      setCooldown(RESEND_COOLDOWN_SECONDS)
    } catch {
      // Do Nothing
    }
  }

  const onSubmitCode = ({ code: value }: OtpCodeValues) => {
    setOtpStepError(null)
    setCode(value)
    setStep(2)
  }

  const onSubmitPasswords = async (values: ChangePasswordValues) => {
    if (!code) return
    try {
      await change.mutateAsync({
        currentPassword: values.currentPassword,
        code,
        newPassword: values.newPassword,
      })
      resetAll()
      showSuccess({
        title: 'Password changed',
        message: 'Your password has been updated successfully.',
      })
    } catch (err) {
      if (isOtpError(err)) {
        setCode(null)
        codeForm.reset()
        setCooldown(0)
        setOtpStepError(err)
        setStep(1)
      }
    }
  }

  if (step === 1) {
    return (
      <form
        onSubmit={codeForm.handleSubmit(onSubmitCode)}
        className='flex max-w-md flex-col gap-5'
        noValidate
      >
        <p className='text-sm text-muted-foreground'>
          To change your password, verify it’s you. We’ll email a 6-digit code
          to <span className='font-semibold text-foreground'>{email}</span>.
        </p>

        <InlineError error={otpStepError ?? requestOtp.error} />

        {!codeSent ? (
          <button
            type='button'
            onClick={onSendCode}
            disabled={requestOtp.isPending}
            className={`self-start ${pillButton}`}
          >
            {requestOtp.isPending && (
              <Loader2 className='size-4 animate-spin' />
            )}
            Send verification code
          </button>
        ) : (
          <>
            <AuthField
              label='Verification Code'
              inputMode='numeric'
              maxLength={6}
              autoComplete='one-time-code'
              autoFocus
              placeholder='6-digit code'
              error={codeForm.formState.errors.code?.message}
              {...codeForm.register('code')}
            />

            <button type='submit' className={`mt-1 self-start ${pillButton}`}>
              Continue
            </button>

            <p className='text-sm text-muted-foreground'>
              Didn’t get a code?{' '}
              <button
                type='button'
                onClick={onSendCode}
                disabled={cooldown > 0 || requestOtp.isPending}
                className='font-semibold text-brand-600 outline-none transition-colors hover:text-brand-700 disabled:cursor-not-allowed disabled:text-muted-foreground'
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
              </button>
            </p>
          </>
        )}
      </form>
    )
  }

  return (
    <form
      onSubmit={passwordForm.handleSubmit(onSubmitPasswords)}
      className='flex max-w-md flex-col gap-5'
      noValidate
    >
      <button
        type='button'
        onClick={() => setStep(1)}
        className='inline-flex items-center gap-1.5 self-start text-sm font-semibold text-muted-foreground outline-none transition-colors hover:text-foreground'
      >
        <ArrowLeft className='size-4' />
        Back
      </button>

      <InlineError error={change.error} />

      <PasswordField
        label='Current Password'
        autoComplete='current-password'
        placeholder='Enter your current password'
        error={passwordForm.formState.errors.currentPassword?.message}
        {...passwordForm.register('currentPassword')}
      />
      <PasswordField
        label='New Password'
        autoComplete='new-password'
        placeholder='Enter your new password'
        error={passwordForm.formState.errors.newPassword?.message}
        {...passwordForm.register('newPassword')}
      />
      <PasswordField
        label='Confirm New Password'
        autoComplete='new-password'
        placeholder='Re-enter your new password'
        error={passwordForm.formState.errors.confirmPassword?.message}
        {...passwordForm.register('confirmPassword')}
      />

      <button
        type='submit'
        disabled={change.isPending}
        className={`mt-2 self-start ${pillButton}`}
      >
        {change.isPending && <Loader2 className='size-4 animate-spin' />}
        Change Password
      </button>
    </form>
  )
}

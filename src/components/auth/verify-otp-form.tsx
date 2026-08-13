import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthField } from './auth-field'
import { AuthSubmitButton } from './auth-submit-button'
import { otpSchema, type OtpValues } from './auth.schemas'
import { InlineError } from '@/components/common'
import { OTP_RESEND_COOLDOWN_SECONDS } from '@/lib/constants'
import { useResendOtp, useVerifyOtp } from '@/hooks'

interface VerifyOtpFormProps {
  email: string
  onVerified: () => void
}

export function VerifyOtpForm({ email, onVerified }: VerifyOtpFormProps) {
  const verify = useVerifyOtp()
  const resend = useResendOtp()
  const [cooldown, setCooldown] = useState(OTP_RESEND_COOLDOWN_SECONDS)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  })

  useEffect(() => {
    if (cooldown <= 0) return
    const id = setInterval(() => setCooldown((s) => s - 1), 1000)
    return () => clearInterval(id)
  }, [cooldown])

  const onSubmit = async (values: OtpValues) => {
    try {
      await verify.mutateAsync({ email, code: values.otp })
      onVerified()
    } catch {
      // Do Nothing
    }
  }

  const onResend = async () => {
    try {
      await resend.mutateAsync({ email })
      setCooldown(OTP_RESEND_COOLDOWN_SECONDS)
    } catch {
      // Do Nothing
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => {
        if (verify.error) verify.reset()
      }}
      className='flex flex-col gap-5'
      noValidate
    >
      <InlineError error={verify.error ?? resend.error} />

      <AuthField
        label='OTP Input'
        inputMode='numeric'
        maxLength={6}
        autoComplete='one-time-code'
        placeholder='6-digit input'
        error={errors.otp?.message}
        autoFocus
        {...register('otp')}
      />

      <AuthSubmitButton className='mt-7 sm:mt-10' loading={verify.isPending}>
        Verify
      </AuthSubmitButton>

      <p className='text-center text-sm text-muted-foreground'>
        Didn’t get a code?{' '}
        <button
          type='button'
          onClick={onResend}
          disabled={cooldown > 0 || resend.isPending}
          className='font-semibold text-brand-600 outline-none transition-colors hover:text-brand-700 disabled:cursor-not-allowed disabled:text-muted-foreground'
        >
          {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
        </button>
      </p>
    </form>
  )
}

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthField } from './auth-field'
import { AuthSubmitButton } from './auth-submit-button'
import { otpSchema, type OtpValues } from './auth.schemas'

interface VerifyOtpFormProps {
  onSuccess: (code: string) => void
}

export function VerifyOtpForm({ onSuccess }: VerifyOtpFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  })

  const onSubmit = async (values: OtpValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600))
    onSuccess(values.otp)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='flex flex-col gap-5'
      noValidate
    >
      <AuthField
        label='OTP Input'
        inputMode='numeric'
        maxLength={6}
        autoComplete='one-time-code'
        placeholder='6-digit input'
        error={errors.otp?.message}
        {...register('otp')}
      />

      <AuthSubmitButton className='mt-7 sm:mt-10' loading={isSubmitting}>
        Verify
      </AuthSubmitButton>
    </form>
  )
}

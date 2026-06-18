import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthField } from './auth-field'
import { PasswordField } from './password-field'
import { AuthSubmitButton } from './auth-submit-button'
import { resetPasswordSchema, type ResetPasswordValues } from './auth.schemas'
import { InlineError } from '@/components/common'
import { useResetPassword } from '@/hooks'

interface ResetPasswordFormProps {
  email: string
  onSuccess: () => void
}

export function ResetPasswordForm({
  email,
  onSuccess,
}: ResetPasswordFormProps) {
  const { mutateAsync, isPending, error, reset } = useResetPassword()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { code: '', newPassword: '', confirmPassword: '' },
  })

  const onSubmit = async (values: ResetPasswordValues) => {
    try {
      await mutateAsync({
        email,
        code: values.code,
        newPassword: values.newPassword,
      })
      onSuccess()
    } catch {
      // Do Nothing
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onChange={() => {
        if (error) reset()
      }}
      className='flex flex-col gap-5'
      noValidate
    >
      <InlineError error={error} />

      <AuthField
        label='Reset Code'
        inputMode='numeric'
        maxLength={6}
        autoComplete='one-time-code'
        placeholder='6-digit code'
        error={errors.code?.message}
        {...register('code')}
      />

      <PasswordField
        label='New Password'
        autoComplete='new-password'
        placeholder='Enter your new password'
        error={errors.newPassword?.message}
        {...register('newPassword')}
      />

      <PasswordField
        label='Confirm Password'
        autoComplete='new-password'
        placeholder='Re-enter your new password'
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      <AuthSubmitButton className='mt-7' loading={isPending}>
        Reset Password
      </AuthSubmitButton>
    </form>
  )
}

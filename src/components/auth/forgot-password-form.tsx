import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthField } from './auth-field'
import { AuthSubmitButton } from './auth-submit-button'
import { forgotPasswordSchema, type ForgotPasswordValues } from './auth.schemas'
import { InlineError } from '@/components/common'
import { useForgotPassword } from '@/hooks'

interface ForgotPasswordFormProps {
  onSuccess: (email: string) => void
}

export function ForgotPasswordForm({ onSuccess }: ForgotPasswordFormProps) {
  const { mutateAsync, isPending, error, reset } = useForgotPassword()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  const onSubmit = async (values: ForgotPasswordValues) => {
    try {
      await mutateAsync(values)
      onSuccess(values.email)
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
        label='Email Address'
        type='email'
        autoComplete='email'
        placeholder='Enter your email address'
        error={errors.email?.message}
        {...register('email')}
      />

      <AuthSubmitButton className='mt-7' loading={isPending}>
        Send reset code
      </AuthSubmitButton>
    </form>
  )
}

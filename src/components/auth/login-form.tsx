import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthField } from './auth-field'
import { AuthSubmitButton } from './auth-submit-button'
import { loginSchema, type LoginValues } from './auth.schemas'
import EyeOnIcon from '@/assets/svgs/EyeOnIcon'
import EyeOffIcon from '@/assets/svgs/EyeOffIcon'

const LOCKED_DEMO_EMAIL = 'locked@dasamonie.com'

interface LoginFormProps {
  onSuccess: (email: string) => void
  onLocked: () => void
}

export function LoginForm({ onSuccess, onLocked }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (values: LoginValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600))
    if (values.email.trim().toLowerCase() === LOCKED_DEMO_EMAIL) {
      onLocked()
      return
    }
    onSuccess(values.email)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='flex flex-col gap-5'
      noValidate
    >
      <AuthField
        label='Email Address'
        type='email'
        autoComplete='email'
        placeholder='Enter your email address'
        error={errors.email?.message}
        {...register('email')}
      />

      <AuthField
        label='Password'
        type={showPassword ? 'text' : 'password'}
        autoComplete='current-password'
        placeholder='Enter your password'
        error={errors.password?.message}
        endAdornment={
          <button
            type='button'
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className='text-foreground transition-colors outline-none hover:text-foreground/70 w-6 h-6'
          >
            {showPassword ? <EyeOnIcon /> : <EyeOffIcon />}
          </button>
        }
        {...register('password')}
      />

      <AuthSubmitButton className='mt-7' loading={isSubmitting}>
        Login
      </AuthSubmitButton>
    </form>
  )
}

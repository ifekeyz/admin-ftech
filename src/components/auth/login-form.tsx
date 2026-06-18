import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { isAxiosError } from 'axios'
import { AuthField } from './auth-field'
import { AuthSubmitButton } from './auth-submit-button'
import { loginSchema, type LoginValues } from './auth.schemas'
import { InlineError } from '@/components/common'
import { useLogin } from '@/hooks'
import EyeOnIcon from '@/assets/svgs/EyeOnIcon'
import EyeOffIcon from '@/assets/svgs/EyeOffIcon'

interface LoginFormProps {
  onSuccess: (email: string) => void
  onLocked?: () => void
}

export function LoginForm({ onSuccess, onLocked }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  const { mutateAsync, isPending, error, reset } = useLogin()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (values: LoginValues) => {
    try {
      await mutateAsync(values)
      onSuccess(values.email)
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 423) onLocked?.()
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

      <Link
        to='/forgot-password'
        className='-mt-1 self-end text-[13px] font-semibold text-brand-600 outline-none transition-colors hover:text-brand-700'
      >
        Forgot password?
      </Link>

      <AuthSubmitButton className='mt-5' loading={isPending}>
        Login
      </AuthSubmitButton>
    </form>
  )
}

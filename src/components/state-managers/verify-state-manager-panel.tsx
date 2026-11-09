import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { InlineError } from '@/components/common'
import { useResendCooldown } from '@/hooks'
import {
  verifyStateManagerSchema,
  type VerifyStateManagerValues,
} from './state-manager.schemas'

interface VerifyStateManagerPanelProps {
  email: string
  existingStaff: boolean
  onVerify: (code: string) => void
  isVerifying?: boolean
  verifyError?: unknown
  onResend: () => void
  isResending?: boolean
  resendError?: unknown
  onStartOver: () => void
}

const inputClass =
  'h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm tracking-[0.3em] text-foreground placeholder:tracking-normal placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
const secondaryButtonClass =
  'rounded-full border border-navy-700 bg-card px-8 py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:cursor-not-allowed disabled:opacity-60'

export function VerifyStateManagerPanel({
  email,
  existingStaff,
  onVerify,
  isVerifying = false,
  verifyError,
  onResend,
  isResending = false,
  resendError,
  onStartOver,
}: VerifyStateManagerPanelProps) {
  const { remaining, restart } = useResendCooldown()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyStateManagerValues>({
    resolver: zodResolver(verifyStateManagerSchema),
    defaultValues: { code: '' },
  })

  const resend = () => {
    restart()
    onResend()
  }

  return (
    <div className='flex flex-col gap-6'>
      <div>
        <h2 className='text-lg font-bold text-foreground'>
          Enter verification code
        </h2>
        <p className='mt-1 text-sm text-muted-foreground'>
          A 6-digit code was emailed to{' '}
          <span className='font-semibold break-all text-foreground'>
            {email}
          </span>
          . Ask the State Manager for the code, then enter it below to create
          their account.
        </p>
      </div>

      {existingStaff && (
        <div
          role='status'
          className='rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900'
        >
          A staff account with this email already exists.
        </div>
      )}

      <form
        onSubmit={handleSubmit((values) => onVerify(values.code))}
        noValidate
        className='flex max-w-[420px] flex-col gap-5'
      >
        <InlineError error={verifyError} />

        <div className='flex flex-col gap-2'>
          <label
            htmlFor='sm-otp'
            className='text-sm font-semibold text-foreground'
          >
            Verification Code:
          </label>
          <input
            id='sm-otp'
            inputMode='numeric'
            maxLength={6}
            autoComplete='off'
            placeholder='6-digit code'
            aria-invalid={!!errors.code}
            className={inputClass}
            {...register('code')}
          />
          {errors.code && (
            <p className='text-xs text-destructive'>{errors.code.message}</p>
          )}
        </div>

        <button
          type='submit'
          disabled={isVerifying}
          className='self-start rounded-full bg-navy-700 px-10 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-60'
        >
          {isVerifying ? 'Verifying…' : 'Verify & create account'}
        </button>
      </form>

      <div className='flex flex-col gap-3 border-t border-[#F1F1F1] pt-5'>
        <InlineError error={resendError} />
        <div className='flex flex-wrap gap-3'>
          <button
            type='button'
            onClick={resend}
            disabled={isResending || remaining > 0}
            className={secondaryButtonClass}
          >
            {isResending
              ? 'Resending…'
              : remaining > 0
                ? `Resend code in ${remaining}s`
                : 'Resend code'}
          </button>
          <button
            type='button'
            onClick={onStartOver}
            disabled={isVerifying}
            className={secondaryButtonClass}
          >
            Start over
          </button>
        </div>
      </div>
    </div>
  )
}

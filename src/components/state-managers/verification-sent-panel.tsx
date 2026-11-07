import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { InlineError } from '@/components/common'
import SuccessIcon from '@/assets/svgs/SuccessIcon'
import { OTP_RESEND_COOLDOWN_SECONDS } from '@/lib/constants'

interface VerificationSentPanelProps {
  email: string
  existingStaff: boolean
  /** Null when the Agents app URL is not configured. */
  verifyLink: string | null
  onResend: () => void
  isResending?: boolean
  resendError?: unknown
  onReset: () => void
}

const secondaryButtonClass =
  'rounded-full border border-navy-700 bg-card px-8 py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:cursor-not-allowed disabled:opacity-60'

function useCooldown(): { remaining: number; restart: () => void } {
  const [availableAt, setAvailableAt] = useState(
    () => Date.now() + OTP_RESEND_COOLDOWN_SECONDS * 1000,
  )
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  return {
    remaining: Math.max(0, Math.ceil((availableAt - now) / 1000)),
    restart: () => {
      const start = Date.now()
      setNow(start)
      setAvailableAt(start + OTP_RESEND_COOLDOWN_SECONDS * 1000)
    },
  }
}

export function VerificationSentPanel({
  email,
  existingStaff,
  verifyLink,
  onResend,
  isResending = false,
  resendError,
  onReset,
}: VerificationSentPanelProps) {
  const [copied, setCopied] = useState(false)
  const { remaining, restart } = useCooldown()

  const copyLink = async () => {
    if (!verifyLink) return
    try {
      await navigator.clipboard.writeText(verifyLink)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard can be blocked; the link stays visible to copy by hand.
    }
  }

  const resend = () => {
    restart()
    onResend()
  }

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex items-start gap-4'>
        <div className='grid size-12 shrink-0 place-items-center rounded-full bg-brand-500 text-white'>
          <span className='size-6'>
            <SuccessIcon />
          </span>
        </div>
        <div className='min-w-0'>
          <h2 className='text-lg font-bold text-foreground'>
            Verification code sent
          </h2>
          <p className='mt-1 text-sm text-muted-foreground'>
            A 6-digit code was emailed to{' '}
            <span className='font-semibold break-all text-foreground'>
              {email}
            </span>
            . The account is created once they enter it. Send them the link
            below so they can verify.
          </p>
        </div>
      </div>

      {existingStaff && (
        <div
          role='status'
          className='rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900'
        >
          A staff account with this email already exists.
        </div>
      )}

      <div className='flex flex-col gap-2'>
        <span className='text-sm font-semibold text-foreground'>
          Verification link
        </span>
        {verifyLink ? (
          <div className='flex flex-col gap-3 sm:flex-row'>
            <input
              readOnly
              value={verifyLink}
              aria-label='Verification link'
              onFocus={(e) => e.currentTarget.select()}
              className='h-12 min-w-0 flex-1 rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/25'
            />
            <button
              type='button'
              onClick={copyLink}
              className='inline-flex h-12 items-center justify-center gap-2 rounded-full bg-navy-700 px-8 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
            >
              {copied ? (
                <Check className='size-4' />
              ) : (
                <Copy className='size-4' />
              )}
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        ) : (
          <p className='text-sm text-muted-foreground'>
            The Agents app URL isn&apos;t configured (
            <code>VITE_AFFILIATE_APP_URL</code>), so the link can&apos;t be
            built here. Share the Agents app&apos;s{' '}
            <code>/register/verify</code> page with the manager instead.
          </p>
        )}
      </div>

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
          onClick={onReset}
          className={secondaryButtonClass}
        >
          Register another
        </button>
      </div>
    </div>
  )
}

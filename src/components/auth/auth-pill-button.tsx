import * as React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AuthPillButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean
}

export function AuthPillButton({
  loading = false,
  disabled,
  children,
  className,
  ...props
}: AuthPillButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full bg-navy-700 px-8 py-3 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:cursor-not-allowed disabled:opacity-60',
        className
      )}
      {...props}
    >
      {loading && <Loader2 className='size-4 animate-spin' />}
      {children}
    </button>
  )
}

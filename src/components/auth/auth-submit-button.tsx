import * as React from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AuthSubmitButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean
}

export function AuthSubmitButton({
  loading = false,
  disabled,
  children,
  className,
  ...props
}: AuthSubmitButtonProps) {
  return (
    <button
      type='submit'
      disabled={disabled || loading}
      className={cn(
        'inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-700 text-[15px] sm:text-xl py-4 font-semibold text-white',
        'transition-colors outline-none hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-60',
        className
      )}
      {...props}
    >
      {loading && <Loader2 className='size-4 animate-spin' />}
      {children}
    </button>
  )
}

import * as React from 'react'
import { cn } from '@/lib/utils'

interface AuthFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
  endAdornment?: React.ReactNode
  ref?: React.Ref<HTMLInputElement>
}

export function AuthField({
  label,
  error,
  endAdornment,
  id,
  className,
  ref,
  ...props
}: AuthFieldProps) {
  const fieldId = id ?? props.name
  return (
    <div className='flex flex-col gap-2 sm:gap-3'>
      <label
        htmlFor={fieldId}
        className='text-[13px] sm:text-base font-semibold text-foreground'
      >
        {label}
      </label>
      <div className='relative'>
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          className={cn(
            'h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 sm:px-5 text-sm text-foreground',
            'placeholder:text-[#868686] transition-colors outline-none',
            'focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25',
            'aria-invalid:border-destructive aria-invalid:focus:ring-destructive/20',
            endAdornment && 'pr-12',
            className
          )}
          {...props}
        />
        {endAdornment && (
          <div className='absolute inset-y-0 right-[26px] flex items-center'>
            {endAdornment}
          </div>
        )}
      </div>
      {error && <p className='text-xs text-destructive'>{error}</p>}
    </div>
  )
}

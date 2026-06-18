import * as React from 'react'
import { useState } from 'react'
import { AuthField } from './auth-field'
import EyeOnIcon from '@/assets/svgs/EyeOnIcon'
import EyeOffIcon from '@/assets/svgs/EyeOffIcon'

interface PasswordFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
  error?: string
  ref?: React.Ref<HTMLInputElement>
}

export function PasswordField({
  label,
  error,
  ref,
  ...props
}: PasswordFieldProps) {
  const [show, setShow] = useState(false)

  return (
    <AuthField
      label={label}
      error={error}
      ref={ref}
      type={show ? 'text' : 'password'}
      endAdornment={
        <button
          type='button'
          onClick={() => setShow((v) => !v)}
          aria-label={show ? 'Hide password' : 'Show password'}
          className='h-6 w-6 text-foreground outline-none transition-colors hover:text-foreground/70'
        >
          {show ? <EyeOnIcon /> : <EyeOffIcon />}
        </button>
      }
      {...props}
    />
  )
}

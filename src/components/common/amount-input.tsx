import { cn } from '@/lib/utils'
import { formatAmountInput } from '@/lib/format-amount-input'

interface AmountInputProps {
  id?: string
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  placeholder?: string
  ariaInvalid?: boolean
  className?: string
  prefix?: string
}

export function AmountInput({
  id,
  value,
  onChange,
  onBlur,
  placeholder,
  ariaInvalid,
  className,
  prefix,
}: AmountInputProps) {
  return (
    <div className='relative'>
      {prefix && (
        <span className='pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-sm text-muted-foreground'>
          {prefix}
        </span>
      )}
      <input
        id={id}
        type='text'
        inputMode='decimal'
        value={value}
        placeholder={placeholder}
        aria-invalid={ariaInvalid}
        onChange={(e) => onChange(formatAmountInput(e.target.value))}
        onBlur={onBlur}
        className={cn(
          'h-12 w-full rounded-[8px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25',
          prefix && 'pl-8',
          className,
        )}
      />
    </div>
  )
}

import { cn } from '@/lib/utils'

interface SegmentToggleProps<T extends string> {
  value: T
  onChange: (value: T) => void
  options: { value: T; label: string }[]
  ariaLabel: string
  className?: string
}

export function SegmentToggle<T extends string>({
  value,
  onChange,
  options,
  ariaLabel,
  className,
}: SegmentToggleProps<T>) {
  return (
    <div
      role='radiogroup'
      aria-label={ariaLabel}
      className={cn(
        'inline-flex shrink-0 items-center gap-1 self-start rounded-full bg-muted p-1 sm:self-auto',
        className,
      )}
    >
      {options.map((opt) => (
        <button
          key={opt.value}
          type='button'
          role='radio'
          aria-checked={value === opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-navy-700/40',
            value === opt.value
              ? 'bg-navy-700 text-white'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

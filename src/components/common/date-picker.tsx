import { useState } from 'react'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'
import type { Matcher } from 'react-day-picker'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { cn } from '@/lib/utils'

interface DatePickerProps {
  value?: Date
  onChange: (date?: Date) => void
  placeholder?: string
  ariaLabel?: string
  className?: string

  disabled?: Matcher | Matcher[]
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'Select date',
  ariaLabel,
  className,
  disabled,
}: DatePickerProps) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={ariaLabel}
        className={cn(
          'flex h-13 w-full items-center justify-between gap-2 rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm outline-none transition-colors focus-visible:border-brand-500 focus-visible:ring-2 focus-visible:ring-brand-500/25',
          value ? 'text-foreground' : 'text-[#868686]',
          className,
        )}
      >
        <span className='truncate'>
          {value ? format(value, 'dd MMM yyyy') : placeholder}
        </span>
        <CalendarIcon className='size-4 shrink-0 text-muted-foreground' />
      </PopoverTrigger>
      <PopoverContent align='start' className='w-auto p-0'>
        <Calendar
          mode='single'
          selected={value}
          onSelect={(date) => {
            onChange(date ?? undefined)
            setOpen(false)
          }}
          disabled={disabled}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  )
}

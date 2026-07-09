import { Check, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { RefundEligibility } from '@/types/refund'

interface RefundEligibilityListProps {
  eligibility: RefundEligibility
}

export function RefundEligibilityList({
  eligibility,
}: RefundEligibilityListProps) {
  const rows: { label: string; pass: boolean }[] = [
    { label: 'Original debit cleared', pass: eligibility.debitCleared },
    { label: 'Service demonstrably failed', pass: eligibility.serviceFailed },
    { label: 'Not already refunded', pass: !eligibility.alreadyRefunded },
  ]

  return (
    <div className='rounded-[12px] bg-[#F6F6F6] px-4'>
      {rows.map((row, index) => (
        <div
          key={row.label}
          className={cn(
            'flex items-center justify-between gap-4 py-3.5',
            index < rows.length - 1 && 'border-b border-[#E5E5E5]',
          )}
        >
          <span className='text-sm text-muted-foreground'>{row.label}</span>
          <span
            className={cn(
              'grid size-5 shrink-0 place-items-center rounded-full',
              row.pass
                ? 'bg-green-100 text-green-700'
                : 'bg-destructive/10 text-destructive',
            )}
          >
            {row.pass ? (
              <Check className='size-3.5' />
            ) : (
              <X className='size-3.5' />
            )}
          </span>
        </div>
      ))}
    </div>
  )
}

import { useState } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { PortfolioAlert } from '@/types/savings'

interface PortfolioAlertStripProps {
  alerts: PortfolioAlert[]
}

export function PortfolioAlertStrip({ alerts }: PortfolioAlertStripProps) {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set())
  const visible = alerts.filter((a) => !dismissed.has(a.id))

  if (visible.length === 0) return null

  return (
    <div className='flex flex-col gap-2'>
      {visible.map((alert) => (
        <div
          key={alert.id}
          className={cn(
            'flex items-center justify-between gap-3 rounded-[10px] px-4 py-3 text-sm font-medium',
            alert.severity === 'error'
              ? 'bg-destructive/10 text-destructive'
              : 'bg-amber-50 text-amber-800',
          )}
        >
          <span>{alert.message}</span>
          <button
            type='button'
            onClick={() => setDismissed((prev) => new Set([...prev, alert.id]))}
            aria-label='Dismiss'
            className='shrink-0 outline-none opacity-60 hover:opacity-100 focus-visible:opacity-100'
          >
            <X className='size-4' />
          </button>
        </div>
      ))}
    </div>
  )
}

import { cn } from '@/lib/utils'

interface SummaryPillProps {
  label: string
  value: number | string
  className?: string
}

export function SummaryPill({ label, value, className }: SummaryPillProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between rounded-[8px] px-4 py-3.5',
        className
      )}
    >
      <span className='text-sm font-medium text-[#3A3A3ACC]'>{label}</span>
      <span className='text-xl font-bold text-foreground'>{value}</span>
    </div>
  )
}

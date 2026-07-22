import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

export interface InfoRow {
  label: string
  value: ReactNode
  valueClassName?: string
}

interface InfoCardProps {
  rows: InfoRow[]
}

export function InfoCard({ rows }: InfoCardProps) {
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
          <span className='shrink-0 text-sm text-muted-foreground'>
            {row.label}
          </span>
          <span
            className={cn(
              'min-w-0 text-right text-sm font-medium wrap-break-word text-foreground',
              row.valueClassName,
            )}
          >
            {row.value}
          </span>
        </div>
      ))}
    </div>
  )
}

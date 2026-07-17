import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { IconTile } from './icon-tile'

interface StatCardProps {
  label: string
  value: string
  subtitle?: string
  icon?: ReactNode
  tone?: 'default' | 'hero'
}

export function StatCard({
  label,
  value,
  subtitle,
  icon,
  tone = 'default',
}: StatCardProps) {
  if (tone === 'hero') {
    return (
      <div className='flex h-full items-start justify-between gap-4 rounded-[16px] bg-navy-700 p-5'>
        <div className='min-w-0'>
          <p className='text-sm font-medium text-navy-100'>{label}</p>
          <p className='mt-3 truncate text-[28px] leading-none font-bold text-white'>
            {value}
          </p>
          {subtitle && (
            <p className='mt-2 text-sm font-medium text-brand-400'>
              {subtitle}
            </p>
          )}
        </div>
        {icon && <IconTile className='bg-white/10 text-white'>{icon}</IconTile>}
      </div>
    )
  }

  return (
    <div className='flex h-full items-start justify-between gap-4 rounded-[16px] bg-card p-5 border border-[#D2D2D266]'>
      <div className='min-w-0'>
        <p className='text-sm text-muted-foreground'>{label}</p>
        <p className='mt-3 truncate text-[28px] leading-none font-bold text-foreground'>
          {value}
        </p>
        {subtitle && (
          <p className={cn('mt-2 text-sm text-muted-foreground')}>{subtitle}</p>
        )}
      </div>
      {icon && <IconTile>{icon}</IconTile>}
    </div>
  )
}

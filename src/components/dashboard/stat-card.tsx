import { type ReactNode } from 'react'
import { IconTile } from './icon-tile'

interface StatCardProps {
  label: string
  value: string
  icon?: ReactNode
}

export function StatCard({ label, value, icon }: StatCardProps) {
  return (
    <div className='flex items-start justify-between gap-4 rounded-[16px] bg-card p-5 border border-[#D2D2D266]'>
      <div className='min-w-0'>
        <p className='text-sm text-muted-foreground'>{label}</p>
        <p className='mt-3 truncate text-[28px] leading-none font-bold text-foreground'>
          {value}
        </p>
      </div>
      <IconTile>{icon}</IconTile>
    </div>
  )
}

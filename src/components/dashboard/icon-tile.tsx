import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface IconTileProps {
  children?: ReactNode
  className?: string
}

export function IconTile({ children, className }: IconTileProps) {
  return (
    <span
      className={cn(
        'grid size-12 shrink-0 place-items-center rounded-[10px] bg-brand-500 text-white',
        className
      )}
    >
      {children}
    </span>
  )
}

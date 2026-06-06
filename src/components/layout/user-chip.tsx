import { cn } from '@/lib/utils'

interface UserChipProps {
  name: string
  initials: string
  className?: string
}

export function UserChip({ name, initials, className }: UserChipProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2.5 rounded-[10px] border border-[##D2D2D2] bg-[#FCFCFC] px-4 py-2',
        className
      )}
    >
      <span className='grid size-6 border border-[#F5F5F5] shrink-0 place-items-center rounded-full bg-[#2F7D32] text-[11px] font-bold text-white shadow-[0px_2px_6.6px_0px_#00000040]'>
        {initials}
      </span>
      <span className='truncate text-[13px] font-semibold text-foreground'>
        {name}
      </span>
    </div>
  )
}

import { cn } from '@/lib/utils'

interface LogoProps {
  markOnly?: boolean
  className?: string
  markClassName?: string
  wordmarkClassName?: string
}

export function Logo({
  markOnly = false,
  className,
  markClassName,
  wordmarkClassName,
}: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <img
        src='/assets/images/dasamonie-icon.svg'
        alt='Dasamonie'
        className={cn('h-9 sm:h-11 w-auto', markClassName)}
        draggable={false}
      />
      {!markOnly && (
        <span
          className={cn(
            'font-heading text-3xl sm:text-[38px] leading-[100%] font-bold tracking-[-4%]',
            wordmarkClassName
          )}
        >
          Dasamonie
        </span>
      )}
    </span>
  )
}

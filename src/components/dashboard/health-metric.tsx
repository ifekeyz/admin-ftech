import { IconTile } from './icon-tile'

interface HealthMetricProps {
  label: string
  value: string
}

export function HealthMetric({ label, value }: HealthMetricProps) {
  return (
    <div className='flex items-center gap-3 rounded-[8px] bg-[#ECECEC] p-2.5 sm:p-4'>
      <IconTile className='size-8 rounded-[6px]' />
      <span className='flex-1 text-sm sm:text-base font-medium text-foreground'>
        {label}
      </span>
      <span className='rounded-[8px]  bg-card px-4 sm:px-6 py-2 text-sm font-semibold text-foreground'>
        {value}
      </span>
    </div>
  )
}

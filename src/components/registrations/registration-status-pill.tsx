import { cn } from '@/lib/utils'
import { type RegistrationStatusInfo } from './registrations.data'

export function RegistrationStatusPill({
  status,
  className,
}: {
  status: RegistrationStatusInfo
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-0.5', className)}>
      <span
        className={cn(
          'font-medium',
          status.isCompleted ? 'text-[#2F9E44]' : 'text-[#E08A3C]',
        )}
      >
        {status.isCompleted ? 'Completed' : 'In Progress'}
      </span>
      <span
        className={cn(
          'text-xs font-medium',
          status.isPayment ? 'text-[#2F9E44]' : 'text-muted-foreground',
        )}
      >
        {status.isPayment ? 'Paid' : 'Unpaid'}
      </span>
    </div>
  )
}

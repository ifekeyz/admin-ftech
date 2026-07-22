import { cn } from '@/lib/utils'
import { BUSINESS_ACTIVE_STYLES } from './business-labels.data'

interface BusinessStatusBadgeProps {
  active: boolean
  className?: string
}

export function BusinessStatusBadge({
  active,
  className,
}: BusinessStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        BUSINESS_ACTIVE_STYLES[active ? 'active' : 'inactive'],
        className,
      )}
    >
      {active ? 'Active' : 'Inactive'}
    </span>
  )
}

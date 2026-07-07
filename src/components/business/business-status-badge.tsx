import { cn } from '@/lib/utils'
import type { BusinessStatus } from '@/types/business'
import {
  BUSINESS_STATUS_LABELS,
  BUSINESS_STATUS_STYLES,
} from './business-labels.data'

interface BusinessStatusBadgeProps {
  status: BusinessStatus
  className?: string
}

export function BusinessStatusBadge({
  status,
  className,
}: BusinessStatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        BUSINESS_STATUS_STYLES[status],
        className,
      )}
    >
      {BUSINESS_STATUS_LABELS[status]}
    </span>
  )
}

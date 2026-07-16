import { cn } from '@/lib/utils'
import type { AdminStatus } from '@/types/admin'
import { ADMIN_STATUS_COLOR, ADMIN_STATUS_LABEL } from './admin-users.data'

interface AdminStatusTextProps {
  status: AdminStatus
  className?: string
}

export function AdminStatusText({ status, className }: AdminStatusTextProps) {
  return (
    <span className={cn('font-medium', ADMIN_STATUS_COLOR[status], className)}>
      {ADMIN_STATUS_LABEL[status]}
    </span>
  )
}

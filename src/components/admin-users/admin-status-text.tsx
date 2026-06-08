import { cn } from '@/lib/utils'
import { type AdminStatus } from './admin-users.data'

const STATUS_COLOR: Record<AdminStatus, string> = {
  Active: 'text-[#2F9E44]',
  Inactive: 'text-[#3A3A3A]',
}

interface AdminStatusTextProps {
  status: AdminStatus
  className?: string
}

export function AdminStatusText({ status, className }: AdminStatusTextProps) {
  return (
    <span className={cn('font-medium', STATUS_COLOR[status], className)}>
      {status}
    </span>
  )
}

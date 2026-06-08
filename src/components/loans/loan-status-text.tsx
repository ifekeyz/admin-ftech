import { cn } from '@/lib/utils'
import { type LoanStatus } from './loans.data'

const STATUS_COLOR: Record<LoanStatus, string> = {
  Approve: 'text-[#2F9E44]',
  Declined: 'text-[#E03131]',
  'Under Review': 'text-[#E08A3C]',
}

interface LoanStatusTextProps {
  status: LoanStatus
  className?: string
}

export function LoanStatusText({ status, className }: LoanStatusTextProps) {
  return (
    <span className={cn('font-medium', STATUS_COLOR[status], className)}>
      {status}
    </span>
  )
}

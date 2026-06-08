import { cn } from '@/lib/utils'
import { type KycTab } from './kyc.data'

const STATUS_COLOR: Record<KycTab, string> = {
  Pending: 'text-[#E08A3C]',
  'Under Review': 'text-[#2F6FED]',
  Approved: 'text-[#2F9E44]',
  Rejected: 'text-[#E03131]',
  Escalated: 'text-[#8B5CF6]',
}

interface KycStatusTextProps {
  status: KycTab
  className?: string
}

export function KycStatusText({ status, className }: KycStatusTextProps) {
  return (
    <span className={cn('font-medium', STATUS_COLOR[status], className)}>
      {status}
    </span>
  )
}

import { cn } from '@/lib/utils'
import { type TxnStatus } from './transactions.data'

const STATUS_COLOR: Record<TxnStatus, string> = {
  Successful: 'text-[#2F9E44]',
  Failed: 'text-[#E03131]',
  Pending: 'text-[#E08A3C]',
}

interface TxnStatusTextProps {
  status: TxnStatus
  className?: string
}

export function TxnStatusText({ status, className }: TxnStatusTextProps) {
  return (
    <span className={cn('font-medium', STATUS_COLOR[status], className)}>
      {status}
    </span>
  )
}

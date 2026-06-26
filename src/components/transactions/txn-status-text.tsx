import { cn } from '@/lib/utils'
import { type TxnStatus } from './transactions.data'

const STATUS_COLOR: Record<TxnStatus, string> = {
  successful: 'text-[#2F9E44]',
  failed: 'text-[#E03131]',
  pending: 'text-[#E08A3C]',
}

const STATUS_LABEL: Record<TxnStatus, string> = {
  successful: 'Successful',
  failed: 'Failed',
  pending: 'Pending',
}

interface TxnStatusTextProps {
  status: TxnStatus
  className?: string
}

export function TxnStatusText({ status, className }: TxnStatusTextProps) {
  return (
    <span className={cn('font-medium', STATUS_COLOR[status], className)}>
      {STATUS_LABEL[status]}
    </span>
  )
}

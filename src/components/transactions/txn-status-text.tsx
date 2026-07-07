import { cn } from '@/lib/utils'
import { type TxnStatus } from './transactions.data'

const STATUS_STYLE: Record<TxnStatus, string> = {
  successful: 'bg-[#34C7591F] text-[#2F9E44]',
  failed: 'bg-[#E031311F] text-[#E03131]',
  pending: 'bg-[#FF8D281F] text-[#E08A3C]',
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
    <span
      className={cn(
        'inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold',
        STATUS_STYLE[status],
        className,
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  )
}

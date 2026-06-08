import { cn } from '@/lib/utils'
import { type WalletStatus } from './wallets.data'

const STATUS_COLOR: Record<WalletStatus, string> = {
  Active: 'text-[#2F9E44]',
  Frozen: 'text-[#E03131]',
}

interface WalletStatusTextProps {
  status: WalletStatus
  className?: string
}

export function WalletStatusText({ status, className }: WalletStatusTextProps) {
  return (
    <span className={cn('font-semibold', STATUS_COLOR[status], className)}>
      {status}
    </span>
  )
}

import { cn } from '@/lib/utils'
import type { RevokeAccess } from '@/types/user'

const ACCESS_LABEL: Record<RevokeAccess, string> = {
  none: 'Access: active',
  suspend: 'Access: suspended',
  'soft-block': 'Access: soft blocked',
  'full-block': 'Access: deactivated',
}

const ACCESS_STYLE: Record<RevokeAccess, string> = {
  none: 'bg-[#34C7591F] text-[#2F9E44]',
  suspend: 'bg-[#FF8D281F] text-[#E08A3C]',
  'soft-block': 'bg-[#FF8D281F] text-[#E08A3C]',
  'full-block': 'bg-destructive/10 text-destructive',
}

interface AccountStatusChipsProps {
  status: RevokeAccess
  pndBlocked: boolean
  className?: string
}

export function AccountStatusChips({
  status,
  pndBlocked,
  className,
}: AccountStatusChipsProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      <span
        className={cn(
          'inline-flex rounded-full px-3 py-1 text-xs font-semibold',
          ACCESS_STYLE[status]
        )}
      >
        {ACCESS_LABEL[status]}
      </span>
      <span
        className={cn(
          'inline-flex rounded-full px-3 py-1 text-xs font-semibold',
          pndBlocked
            ? 'bg-destructive/10 text-destructive'
            : 'bg-[#34C7591F] text-[#2F9E44]'
        )}
      >
        {pndBlocked ? 'Transactions: PND blocked' : 'Transactions: active'}
      </span>
    </div>
  )
}

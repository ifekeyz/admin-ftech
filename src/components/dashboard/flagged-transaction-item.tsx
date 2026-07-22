import { cn } from '@/lib/utils'
import { StatusBadge } from './status-badge'
import { type FlaggedAccount, type FlagStatus } from './dashboard.data'

const BORDER_COLOR: Record<FlagStatus, string> = {
  'Under Review': 'border-l-[#F0997B]',
  Flagged: 'border-l-[#D2716D]',
  Investigating: 'border-l-[#ADADAD]',
}

interface FlaggedAccountItemProps {
  account: FlaggedAccount
}

export function FlaggedAccountItem({ account }: FlaggedAccountItemProps) {
  return (
    <li
      className={cn(
        'flex items-center justify-between gap-3 rounded-r-[8px] border-l-[3px] bg-muted px-4 py-3',
        BORDER_COLOR[account.status],
      )}
    >
      <div className='min-w-0'>
        <p className='truncate text-sm font-semibold text-foreground'>
          {account.name}
        </p>
        <p className='truncate text-xs text-muted-foreground'>
          {account.reason}
        </p>
      </div>
      <StatusBadge status={account.status} />
    </li>
  )
}

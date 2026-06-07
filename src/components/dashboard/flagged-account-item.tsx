import { cn } from '@/lib/utils'
import { StatusBadge } from './status-badge'
import { type FlaggedAccount, type FlagStatus } from './dashboard.data'

const DOT_COLOR: Record<FlagStatus, string> = {
  'Under Review': 'bg-[#FF8D28]',
  Flagged: 'bg-[#FF383C]',
  Investigating: 'bg-[#3A3A3A]',
}

interface FlaggedAccountItemProps {
  account: FlaggedAccount
}

export function FlaggedAccountItem({ account }: FlaggedAccountItemProps) {
  return (
    <li className='flex items-center justify-between gap-3 rounded-[12px] bg-[#ECECEC] border border-[#EFEFEF] px-4 py-3'>
      <div className='flex min-w-0 items-start gap-3'>
        <span
          className={cn(
            'mt-1.5 size-3 shrink-0 rounded-full',
            DOT_COLOR[account.status]
          )}
        />
        <div className='min-w-0'>
          <p className='truncate font-semibold text-foreground'>
            {account.name}
          </p>
          <p className='truncate text-[13px] text-muted-foreground'>
            {account.reason}
          </p>
        </div>
      </div>
      <StatusBadge status={account.status} />
    </li>
  )
}

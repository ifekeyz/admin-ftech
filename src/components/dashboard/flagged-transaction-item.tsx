import { useNavigate } from 'react-router-dom'
import { formatCurrency, formatRelativeTime, formatSlug } from '@/lib/utils'
import type { FraudLogItem } from '@/types/fraud'

interface FlaggedTransactionItemProps {
  item: FraudLogItem
}

export function FlaggedTransactionItem({ item }: FlaggedTransactionItemProps) {
  const navigate = useNavigate()
  const userName = item.user?.fullName?.trim() || 'Unknown user'

  return (
    <li className='flex items-center justify-between gap-3 rounded-[8px] bg-muted px-4 py-3'>
      <div className='min-w-0'>
        <button
          type='button'
          onClick={() => navigate(`/users?user=${item.userId}`)}
          className='block max-w-full truncate text-left text-sm font-semibold text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
        >
          {userName}
        </button>
        <p className='truncate text-xs text-muted-foreground'>
          {formatSlug(item.feature)} · {formatCurrency(item.amount, item.currency)}
        </p>
      </div>
      <span className='shrink-0 text-xs text-muted-foreground'>
        {formatRelativeTime(item.createdAt)}
      </span>
    </li>
  )
}

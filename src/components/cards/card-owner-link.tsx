import { useNavigate } from 'react-router-dom'
import type { CardRow } from '@/types/card'

export function CardOwnerLink({ row }: { row: CardRow }) {
  const navigate = useNavigate()

  return (
    <div className='flex flex-col gap-0.5'>
      <button
        type='button'
        onClick={() => navigate(`/users?user=${row.ownerId}`)}
        className='text-left font-medium text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
      >
        {row.cardholder}
      </button>
      <span className='text-xs text-muted-foreground'>
        {row.currency} · {row.form === 'virtual' ? 'Virtual' : 'Physical'}
      </span>
    </div>
  )
}

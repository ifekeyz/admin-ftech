import { useNavigate } from 'react-router-dom'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import type { VasTransactionRow } from './vas.data'

export function VasUserLink({ row }: { row: VasTransactionRow }) {
  const navigate = useNavigate()

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type='button'
            onClick={() => navigate(`/users?user=${row.userId}`)}
            className='block max-w-full truncate text-left font-medium text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
          />
        }
      >
        {row.userName}
      </TooltipTrigger>
      <TooltipContent>{row.userName}</TooltipContent>
    </Tooltip>
  )
}

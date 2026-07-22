import { useNavigate } from 'react-router-dom'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import type { BusinessRow } from './business.mappers'

export function BusinessNameLink({ row }: { row: BusinessRow }) {
  const navigate = useNavigate()

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type='button'
            onClick={() => navigate(`/users/business/${row.id}`)}
            className='block max-w-full truncate text-left font-medium text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
          />
        }
      >
        {row.businessName}
      </TooltipTrigger>
      <TooltipContent>{row.businessName}</TooltipContent>
    </Tooltip>
  )
}

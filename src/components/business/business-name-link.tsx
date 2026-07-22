import { useNavigate } from 'react-router-dom'
import type { BusinessRow } from './business.mappers'

export function BusinessNameLink({ row }: { row: BusinessRow }) {
  const navigate = useNavigate()
  return (
    <button
      type='button'
      onClick={() => navigate(`/users/business/${row.id}`)}
      className='text-left font-medium text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
    >
      {row.businessName}
    </button>
  )
}

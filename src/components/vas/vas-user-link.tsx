import { useNavigate } from 'react-router-dom'
import type { VasTransaction } from '@/types/vas'

export function VasUserLink({ txn }: { txn: VasTransaction }) {
  const navigate = useNavigate()

  return (
    <button
      type='button'
      onClick={() => navigate(`/users?user=${txn.userId}`)}
      className='text-left font-medium text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
    >
      {txn.userName}
    </button>
  )
}

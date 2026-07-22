import { useNavigate } from 'react-router-dom'

interface FlaggedUserLinkProps {
  userId: string
  userName: string
}

export function FlaggedUserLink({ userId, userName }: FlaggedUserLinkProps) {
  const navigate = useNavigate()
  return (
    <button
      type='button'
      onClick={() => navigate(`/users?user=${userId}`)}
      className='block max-w-full truncate text-left font-medium text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
    >
      {userName}
    </button>
  )
}

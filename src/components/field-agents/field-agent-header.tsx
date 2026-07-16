import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { FieldAgentSummary } from '@/types/field-agent'

interface FieldAgentHeaderProps {
  staff: FieldAgentSummary
}

export function FieldAgentHeader({ staff }: FieldAgentHeaderProps) {
  const navigate = useNavigate()

  return (
    <div className='rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='mb-5 flex items-center gap-3'>
        <button
          type='button'
          onClick={() => navigate(-1)}
          className='inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground'
        >
          <ArrowLeft className='size-4' />
          Back
        </button>
        <span className='text-muted-foreground'>/</span>
        <span className='text-sm font-semibold text-foreground'>
          {staff.fullName}
        </span>
      </div>

      <h2 className='text-2xl font-bold text-foreground'>{staff.fullName}</h2>
      <p className='mt-0.5 text-sm text-muted-foreground'>
        {staff.position} · {staff.state}
      </p>

      <div className='mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3'>
        <div className='flex flex-col gap-1 rounded-[10px] bg-muted p-4'>
          <span className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
            Position
          </span>
          <span className='text-lg font-bold text-foreground'>
            {staff.position}
          </span>
        </div>
        <div className='flex flex-col gap-1 rounded-[10px] bg-muted p-4'>
          <span className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
            State
          </span>
          <span className='text-lg font-bold text-foreground'>
            {staff.state}
          </span>
        </div>
        <div className='flex flex-col gap-1 rounded-[10px] bg-muted p-4'>
          <span className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
            Agent ID
          </span>
          <span className='text-lg font-bold text-foreground'>
            {staff.accountManagerIdentity}
          </span>
        </div>
      </div>
    </div>
  )
}

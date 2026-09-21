import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTopAgents } from '@/hooks'
import { cn } from '@/lib/utils'
import { EmptyState, ErrorState, LoadingState } from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { getMonthOptions } from './agent-kpi.utils'
import { TopAgentCard } from './top-agent-card'

export function TopAgentsPanel() {
  const navigate = useNavigate()
  const monthOptions = useMemo(() => getMonthOptions(), [])
  const [month, setMonth] = useState(monthOptions[0].value)
  const { data, isLoading, isFetching, isError, error, refetch } =
    useTopAgents(month)

  return (
    <section className='flex flex-col gap-5 rounded-[16px] bg-card p-5 sm:p-6'>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
        <div>
          <h2 className='text-lg font-bold text-foreground sm:text-xl'>
            Top agents of the month
          </h2>
          <p className='mt-1 text-[13px] text-muted-foreground'>
            The three best-performing agents for the selected month.
          </p>
        </div>
        <Select
          items={monthOptions}
          value={month}
          onValueChange={(value) => value && setMonth(value)}
        >
          <SelectTrigger
            aria-label='Select month'
            className='h-10! w-full rounded-[8px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm sm:w-48'
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {monthOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading || !data ? (
        <LoadingState label='Loading top agents…' />
      ) : data.winners.length === 0 ? (
        <EmptyState
          title='No top agents yet'
          description='No agent activity was recorded for this month.'
        />
      ) : (
        <div
          className={cn(
            'grid grid-cols-1 gap-4 transition-opacity lg:grid-cols-3',
            isFetching && 'pointer-events-none opacity-50',
          )}
        >
          {data.winners.map((agent) => (
            <TopAgentCard
              key={agent.staffId}
              agent={agent}
              onOpen={(staffId) => navigate(`/field-agents/${staffId}`)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

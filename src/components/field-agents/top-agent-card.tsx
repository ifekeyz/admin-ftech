import { cn } from '@/lib/utils'
import type { TopAgent } from '@/types/agent-kpi'
import { formatKpiValue } from './agent-kpi.utils'

interface TopAgentCardProps {
  agent: TopAgent
  onOpen: (staffId: string) => void
}

export function TopAgentCard({ agent, onOpen }: TopAgentCardProps) {
  const isFirst = agent.rank === 1
  const stats = [
    { label: 'Revenue', value: formatKpiValue('revenueGenerated', agent.kpis.revenueGenerated) },
    { label: 'Volume', value: formatKpiValue('transactionVolume', agent.kpis.transactionVolume) },
    { label: 'Active customers', value: formatKpiValue('totalActiveCustomers', agent.kpis.totalActiveCustomers) },
  ]

  return (
    <button
      type='button'
      onClick={() => onOpen(agent.staffId)}
      className={cn(
        'flex flex-col gap-5 rounded-[16px] p-5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-navy-700/40',
        isFirst
          ? 'bg-navy-700 text-white'
          : 'border border-[#D2D2D266] bg-card text-foreground hover:bg-muted/50',
      )}
    >
      <div className='flex items-start justify-between gap-3'>
        <div className='flex min-w-0 items-center gap-3'>
          <span
            className={cn(
              'grid size-10 shrink-0 place-items-center rounded-full text-base font-bold',
              isFirst ? 'bg-brand-500 text-navy-700' : 'bg-brand-100 text-brand-700',
            )}
          >
            {agent.rank}
          </span>
          <div className='min-w-0'>
            <p className='truncate text-base font-bold'>{agent.fullName}</p>
            <p
              className={cn(
                'truncate text-xs',
                isFirst ? 'text-navy-100' : 'text-muted-foreground',
              )}
            >
              {agent.accountManagerIdentity}
            </p>
          </div>
        </div>
        <div className='shrink-0 text-right'>
          <p className='text-xl leading-none font-bold'>{agent.score}</p>
          <p
            className={cn(
              'mt-1 text-xs',
              isFirst ? 'text-navy-100' : 'text-muted-foreground',
            )}
          >
            Score
          </p>
        </div>
      </div>

      <dl className='grid grid-cols-1 gap-2 text-sm'>
        {stats.map((stat) => (
          <div key={stat.label} className='flex items-center justify-between gap-3'>
            <dt className={isFirst ? 'text-navy-100' : 'text-muted-foreground'}>
              {stat.label}
            </dt>
            <dd className='truncate font-semibold'>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </button>
  )
}

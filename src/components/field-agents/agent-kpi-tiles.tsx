import type { AgentKpis } from '@/types/agent-kpi'
import { AGENT_KPI_DEFINITIONS } from './agent-kpi.data'
import { formatKpiValue } from './agent-kpi.utils'

interface AgentKpiTilesProps {
  kpis: AgentKpis
}

export function AgentKpiTiles({ kpis }: AgentKpiTilesProps) {
  return (
    <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
      {AGENT_KPI_DEFINITIONS.map(({ key, label }) => (
        <div
          key={key}
          className='rounded-[12px] border border-[#D2D2D266] bg-card p-4 sm:p-5'
        >
          <p className='text-xs text-muted-foreground sm:text-sm'>{label}</p>
          <p className='mt-2 truncate text-xl leading-none font-bold text-foreground sm:text-2xl'>
            {formatKpiValue(key, kpis[key])}
          </p>
        </div>
      ))}
    </div>
  )
}

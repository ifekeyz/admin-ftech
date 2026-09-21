import { useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatNairaCompact } from '@/lib/utils'
import { SegmentToggle } from '@/components/common'
import type { AgentKpiKey, AgentKpiMonth } from '@/types/agent-kpi'
import { AGENT_KPI_TREND_METRICS } from './agent-kpi.data'
import { formatKpiValue, formatMonthLabel } from './agent-kpi.utils'

interface AgentKpiTrendChartProps {
  data: AgentKpiMonth[]
}

const isMoney = (key: AgentKpiKey) =>
  key === 'revenueGenerated' || key === 'transactionVolume'

export function AgentKpiTrendChart({ data }: AgentKpiTrendChartProps) {
  const [metric, setMetric] = useState<AgentKpiKey>('revenueGenerated')
  const points = data.map((entry) => ({
    label: formatMonthLabel(entry.month),
    value: entry[metric],
  }))

  return (
    <div className='rounded-[12px] border border-[#F1F1F1] p-5'>
      <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <h3 className='text-base font-bold text-foreground'>Monthly trend</h3>
        <SegmentToggle
          ariaLabel='Trend metric'
          value={metric}
          onChange={setMetric}
          options={AGENT_KPI_TREND_METRICS}
        />
      </div>
      <div className='mt-5 h-[260px] w-full'>
        <ResponsiveContainer width='100%' height='100%'>
          <BarChart data={points} margin={{ top: 10, right: 12, bottom: 0, left: 4 }}>
            <CartesianGrid strokeDasharray='4 4' stroke='#E5E7EB' vertical={false} />
            <XAxis
              dataKey='label'
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#868686', fontSize: 12 }}
              dy={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#868686', fontSize: 12 }}
              tickFormatter={(value: number) =>
                isMoney(metric) ? formatNairaCompact(value) : value.toLocaleString()
              }
              width={64}
            />
            <Tooltip
              cursor={{ fill: '#F6F6F6' }}
              formatter={(value) =>
                [formatKpiValue(metric, Number(value)), ''] as [string, string]
              }
              labelStyle={{ color: '#0B2545', fontWeight: 600 }}
              contentStyle={{ borderRadius: 10, border: '1px solid #F1F1F1', fontSize: 12 }}
            />
            <Bar dataKey='value' fill='#A1CF70' radius={[6, 6, 0, 0]} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

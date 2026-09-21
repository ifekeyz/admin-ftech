import { format, subMonths } from 'date-fns'
import { formatNaira } from '@/lib/utils'
import type { AgentKpiKey } from '@/types/agent-kpi'
import { TOP_AGENT_MONTH_COUNT } from './agent-kpi.data'

const MONEY_KEYS: AgentKpiKey[] = ['transactionVolume', 'revenueGenerated']

export function formatKpiValue(key: AgentKpiKey, value: number): string {
  if (MONEY_KEYS.includes(key)) return formatNaira(value)
  if (key === 'retentionRate') return `${value}%`
  return value.toLocaleString()
}

/** Last N months as `yyyy-MM` values, newest first. */
export function getMonthOptions(): { value: string; label: string }[] {
  const now = new Date()
  return Array.from({ length: TOP_AGENT_MONTH_COUNT }, (_, i) => {
    const date = subMonths(now, i)
    return { value: format(date, 'yyyy-MM'), label: format(date, 'MMMM yyyy') }
  })
}

export function formatMonthLabel(month: string): string {
  const [year, monthIndex] = month.split('-').map(Number)
  return format(new Date(year, monthIndex - 1, 1), 'MMM yyyy')
}

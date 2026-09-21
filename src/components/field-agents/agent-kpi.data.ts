import type { AgentKpiKey } from '@/types/agent-kpi'

export const AGENT_KPI_DEFINITIONS: {
  key: AgentKpiKey
  label: string
  shortLabel: string
}[] = [
  { key: 'totalRegisteredAccounts', label: 'Registered accounts', shortLabel: 'Registered' },
  { key: 'totalActiveCustomers', label: 'Active customers', shortLabel: 'Active' },
  { key: 'transactionCount', label: 'Transactions', shortLabel: 'Transactions' },
  { key: 'transactionVolume', label: 'Transaction volume', shortLabel: 'Volume' },
  { key: 'revenueGenerated', label: 'Revenue generated', shortLabel: 'Revenue' },
  { key: 'merchantsActivated', label: 'Merchants activated', shortLabel: 'Merchants' },
  { key: 'softPosActivated', label: 'SoftPOS activated', shortLabel: 'SoftPOS' },
  { key: 'retentionRate', label: 'Retention rate', shortLabel: 'Retention' },
]

export const AGENT_KPI_TREND_METRICS: { value: AgentKpiKey; label: string }[] = [
  { value: 'revenueGenerated', label: 'Revenue' },
  { value: 'transactionVolume', label: 'Volume' },
  { value: 'totalRegisteredAccounts', label: 'Registrations' },
]

export const TOP_AGENT_MONTH_COUNT = 12

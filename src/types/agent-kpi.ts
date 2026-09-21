export interface AgentKpis {
  totalRegisteredAccounts: number
  totalActiveCustomers: number
  transactionCount: number
  transactionVolume: number
  revenueGenerated: number
  merchantsActivated: number
  softPosActivated: number
  retentionRate: number
}

export type AgentKpiKey = keyof AgentKpis

export interface AgentKpiParams {
  fromDate?: string
  toDate?: string
}

export interface AgentKpiSummary {
  period: { fromDate: string; toDate: string }
  kpis: AgentKpis
}

export interface AgentKpiMonth extends AgentKpis {
  month: string
}

export interface AgentKpiDetail {
  staff: {
    id: string
    fullName: string
    accountManagerIdentity: string
    position: string
  }
  period: { fromDate: string; toDate: string }
  kpis: AgentKpis
  monthlyTrend: AgentKpiMonth[]
}

export interface TopAgent {
  rank: number
  staffId: string
  fullName: string
  accountManagerIdentity: string
  score: number
  kpis: AgentKpis
}

export interface TopAgentsResponse {
  month: string
  winners: TopAgent[]
}

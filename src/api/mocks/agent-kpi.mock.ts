import {
  differenceInCalendarDays,
  endOfMonth,
  format,
  parse,
  startOfMonth,
  subMonths,
} from 'date-fns'
import type {
  AgentKpiDetail,
  AgentKpiKey,
  AgentKpiParams,
  AgentKpiSummary,
  AgentKpis,
  TopAgentsResponse,
} from '@/types/agent-kpi'

const API_DATE = 'yyyy-MM-dd'
const API_MONTH = 'yyyy-MM'

const AGENT_NAMES = [
  'Ada Obi',
  'Chinedu Okafor',
  'Fatima Bello',
  'Tunde Adeyemi',
  'Ngozi Eze',
  'Ibrahim Musa',
  'Amaka Nwosu',
  'Yusuf Danjuma',
  'Bisi Alade',
  'Emeka Uche',
  'Zainab Sule',
  'Kelechi Ibe',
  'Femi Ogunleye',
  'Halima Garba',
  'Segun Balogun',
  'Chioma Okeke',
  'Musa Abdullahi',
  'Titi Coker',
  'Obinna Nnamdi',
  'Hauwa Umar',
  'Dayo Fashola',
  'Blessing Udoh',
  'Sani Lawal',
  'Kemi Adebayo',
]
const STATES = ['Lagos', 'Abuja', 'Kano', 'Rivers', 'Oyo', 'Enugu']

/** Score weights (backend keeps these in config). Each KPI is normalised to the best agent. */
const SCORE_WEIGHTS: Record<AgentKpiKey, number> = {
  revenueGenerated: 0.3,
  transactionVolume: 0.2,
  totalActiveCustomers: 0.15,
  retentionRate: 0.1,
  totalRegisteredAccounts: 0.1,
  merchantsActivated: 0.075,
  softPosActivated: 0.075,
  transactionCount: 0,
}

const seeded = (seed: number): number => {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

interface MockAgent {
  index: number
  staffId: string
  fullName: string
  accountManagerIdentity: string
  state: string
  weight: number
  retention: number
}

const AGENTS: MockAgent[] = AGENT_NAMES.map((fullName, index) => ({
  index,
  staffId: `STF-${String(index + 1).padStart(4, '0')}`,
  fullName,
  accountManagerIdentity: fullName.toUpperCase().replace(/\s+/g, '-'),
  state: STATES[index % STATES.length],
  weight: 0.4 + seeded(index + 1) * 1.2,
  retention: 55 + seeded(index + 50) * 30,
}))

/** Real agents (from the live API) aren't in the fake list, so derive one from their id. */
function syntheticAgent(staffId: string): MockAgent {
  const hash = [...staffId].reduce((sum, char) => sum + char.charCodeAt(0), 0)
  return {
    index: hash,
    staffId,
    fullName: staffId,
    accountManagerIdentity: staffId,
    state: STATES[hash % STATES.length],
    weight: 0.4 + seeded(hash + 1) * 1.2,
    retention: 55 + seeded(hash + 50) * 30,
  }
}

interface MockRow {
  staffId: string
  fullName: string
  accountManagerIdentity: string
  state: string
  kpis: AgentKpis
}

function kpisFor(agent: MockAgent, from: Date, to: Date): AgentKpis {
  const days = differenceInCalendarDays(to, from) + 1
  const scale = (agent.weight * days) / 30
  const periodSeed =
    agent.index * 1000 + Math.floor(from.getTime() / 86_400_000)
  const j = (n: number) => 0.8 + seeded(periodSeed + n) * 0.4

  const totalRegisteredAccounts = Math.round(60 * scale * j(1))
  const totalActiveCustomers = Math.round(
    totalRegisteredAccounts * (0.55 + seeded(periodSeed + 2) * 0.3),
  )
  const transactionCount = Math.round(
    totalActiveCustomers * (8 + seeded(periodSeed + 3) * 10),
  )
  const transactionVolume = Math.round(
    transactionCount * (14_000 + seeded(periodSeed + 4) * 22_000),
  )
  const revenueGenerated = Math.round(
    transactionVolume * (0.004 + seeded(periodSeed + 5) * 0.004),
  )
  const merchantsActivated = Math.round(
    totalRegisteredAccounts * (0.03 + seeded(periodSeed + 6) * 0.05),
  )
  const softPosActivated = Math.round(
    merchantsActivated * (0.3 + seeded(periodSeed + 7) * 0.5),
  )
  const retentionRate = Number(
    Math.min(95, Math.max(40, agent.retention + (j(8) - 1) * 20)).toFixed(1),
  )

  return {
    totalRegisteredAccounts,
    totalActiveCustomers,
    transactionCount,
    transactionVolume,
    revenueGenerated,
    merchantsActivated,
    softPosActivated,
    retentionRate,
  }
}

function resolveRange(
  fromDate?: string,
  toDate?: string,
): { from: Date; to: Date } {
  const today = new Date()
  const to = toDate ? parse(toDate, API_DATE, new Date()) : today
  const from = fromDate
    ? parse(fromDate, API_DATE, new Date())
    : startOfMonth(to)
  return { from, to }
}

function sumKpis(rows: MockRow[]): AgentKpis {
  const total = rows.reduce<AgentKpis>(
    (acc, row) => ({
      totalRegisteredAccounts:
        acc.totalRegisteredAccounts + row.kpis.totalRegisteredAccounts,
      totalActiveCustomers:
        acc.totalActiveCustomers + row.kpis.totalActiveCustomers,
      transactionCount: acc.transactionCount + row.kpis.transactionCount,
      transactionVolume: acc.transactionVolume + row.kpis.transactionVolume,
      revenueGenerated: acc.revenueGenerated + row.kpis.revenueGenerated,
      merchantsActivated: acc.merchantsActivated + row.kpis.merchantsActivated,
      softPosActivated: acc.softPosActivated + row.kpis.softPosActivated,
      retentionRate: acc.retentionRate + row.kpis.retentionRate,
    }),
    {
      totalRegisteredAccounts: 0,
      totalActiveCustomers: 0,
      transactionCount: 0,
      transactionVolume: 0,
      revenueGenerated: 0,
      merchantsActivated: 0,
      softPosActivated: 0,
      retentionRate: 0,
    },
  )
  return {
    ...total,
    retentionRate: rows.length
      ? Number((total.retentionRate / rows.length).toFixed(1))
      : 0,
  }
}

function allRows(from: Date, to: Date): MockRow[] {
  return AGENTS.map((agent) => ({
    staffId: agent.staffId,
    fullName: agent.fullName,
    accountManagerIdentity: agent.accountManagerIdentity,
    state: agent.state,
    kpis: kpisFor(agent, from, to),
  }))
}

export function buildAgentKpiSummary(
  params: AgentKpiParams = {},
): AgentKpiSummary {
  const { from, to } = resolveRange(params.fromDate, params.toDate)
  return {
    period: { fromDate: format(from, API_DATE), toDate: format(to, API_DATE) },
    kpis: sumKpis(allRows(from, to)),
  }
}

export function buildAgentKpiDetail(
  staffId: string,
  params: AgentKpiParams = {},
): AgentKpiDetail {
  const agent =
    AGENTS.find((a) => a.staffId === staffId) ?? syntheticAgent(staffId)
  const { from, to } = resolveRange(params.fromDate, params.toDate)

  const today = new Date()
  const monthlyTrend = Array.from({ length: 6 }, (_, i) => {
    const monthStart = startOfMonth(subMonths(today, 5 - i))
    const monthEnd = endOfMonth(monthStart)
    return {
      month: format(monthStart, API_MONTH),
      ...kpisFor(agent, monthStart, monthEnd > today ? today : monthEnd),
    }
  })

  return {
    staff: {
      id: agent.staffId,
      fullName: agent.fullName,
      accountManagerIdentity: agent.accountManagerIdentity,
      position: 'Field Agent',
    },
    period: { fromDate: format(from, API_DATE), toDate: format(to, API_DATE) },
    kpis: kpisFor(agent, from, to),
    monthlyTrend,
  }
}

export function buildTopAgents(month?: string): TopAgentsResponse {
  const today = new Date()
  const monthStart = month
    ? parse(month, API_MONTH, new Date())
    : startOfMonth(today)
  const monthEnd = endOfMonth(monthStart)
  const rows = allRows(monthStart, monthEnd > today ? today : monthEnd).filter(
    (row) => row.kpis.totalActiveCustomers >= 1,
  )

  const keys = Object.keys(SCORE_WEIGHTS) as AgentKpiKey[]
  const max = Object.fromEntries(
    keys.map((key) => [key, Math.max(1, ...rows.map((row) => row.kpis[key]))]),
  ) as Record<AgentKpiKey, number>

  const winners = rows
    .map((row) => ({
      row,
      score: keys.reduce(
        (sum, key) => sum + (row.kpis[key] / max[key]) * SCORE_WEIGHTS[key],
        0,
      ),
    }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.row.kpis.revenueGenerated - a.row.kpis.revenueGenerated,
    )
    .slice(0, 3)
    .map(({ row, score }, index) => ({
      rank: index + 1,
      staffId: row.staffId,
      fullName: row.fullName,
      accountManagerIdentity: row.accountManagerIdentity,
      score: Number((score * 100).toFixed(1)),
      kpis: row.kpis,
    }))

  return { month: format(monthStart, API_MONTH), winners }
}

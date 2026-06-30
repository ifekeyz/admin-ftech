export type SavingsProductId =
  | 'dasa-flex'
  | 'dasa-lock'
  | 'dasa-save-goal'
  | 'dasa-spend-and-save'
  | 'dasa-auto'
  | 'dasa-challenge'
  | 'dasa-circle'
  | 'dasa-vault'

export type PlanType =
  | 'flexible'
  | 'locked'
  | 'hard-lock'
  | 'scheduled'
  | 'automation'
  | 'soft-lock'
  | 'configurable'

export type PlanStatus =
  | 'active'
  | 'on-track'
  | 'due'
  | 'pending-payout'
  | 'failed'
  | 'held'
  | 'early-break-requested'
  | 'completed'
  | 'pending'
  | 'escalated'
  | 'scheduled'

export type WithdrawalRequestType =
  | 'maturity-payout'
  | 'early-break'
  | 'partial'
  | 'dispute'

export type WithdrawalRequestStatus =
  | 'new'
  | 'awaiting-checker'
  | 'pending-review'
  | 'approved'
  | 'rejected'
  | 'escalated'

// Screen 1 — Portfolio Overview
export interface PortfolioProductRow {
  productId: SavingsProductId
  label: string
  type: string
  activePlans: number
  customers: number
  totalAum: string
  accruedInterest: string
  avgBalance: string
  maturingInWindow: number | '—' | 'n/a'
  valueMaturingInWindow: string | '—' | 'n/a'
  percentOfAum: string
}

export interface PortfolioKpi {
  totalAum: string
  netFlowToday: string
  netFlow7d: string
  activeSavers: number
  withdrawalDepositRatio: string
  pendingWithdrawalRequests: number
  maturityExceptions: number
}

export interface PortfolioAlert {
  id: string
  message: string
  severity: 'warning' | 'error'
}

// Screen 2 — Upcoming Withdrawals & Maturities
export interface MaturityRow {
  planRef: string
  customerId: string
  customerName: string
  product: string
  tenor: string
  principal: string
  accruedInterest: string
  maturityDate: string
  daysLeft: number
  maturityAction: string
  autoRollover: boolean | null
  status: PlanStatus
}

export interface MaturityWindowTotal {
  plans: number
  principalTotal: string
  accruedInterestTotal: string
  windowDays: number
}

// Screen 3 — Product Drill-down
export interface ProductDrilldownHeader {
  productId: SavingsProductId
  label: string
  type: string
  totalAum: string
  activePlans: number
  customers: number
  accruedInterest: string
  maturingInWindow: number | '—' | 'n/a'
}

export interface ProductCustomerRow {
  customerId: string
  customerName: string
  planRef: string
  tenor: string
  principal: string
  currentBalance: string
  accruedInterest: string
  startDate: string
  maturityDate: string
  daysToMaturity: number
  autoRollover: boolean
  status: PlanStatus
}

// Screen 4 — Customer 360
export interface CustomerSummary {
  id: string
  name: string
  email: string
  kycTier: 1 | 2 | 3
  totalSavingsBalance: string
  totalAccruedInterest: string
  activePlans: number
  hasRiskFlag: boolean
  hasHoldFlag: boolean
  joinedDate: string
}

export interface CustomerPlanRow {
  planRef: string
  product: string
  productId: SavingsProductId
  type: PlanType
  balance: string
  principal: string | null
  accruedInterest: string
  startDate: string
  maturityOrNextWithdrawal: string | null
  daysLeft: number | null
  automation: string | null
  status: PlanStatus
}

export interface LedgerEntry {
  date: string
  type: string
  description: string
  debit: string | null
  credit: string | null
  balance: string
}

// Screen 5 — Withdrawal Requests Queue
export interface WithdrawalRequestRow {
  requestId: string
  customerId: string
  customerName: string
  planRef: string
  product: string
  type: WithdrawalRequestType
  amountRequested: string
  penalty: string | null
  netPayout: string
  requestedAt: string
  sla: string
  maker: string | null
  status: WithdrawalRequestStatus
}

export interface WithdrawalRequestDetail extends WithdrawalRequestRow {
  penaltyBreakdown: string
  customerTier: 1 | 2 | 3
  planStartDate: string
  planMaturityDate: string
  planPrincipal: string
  planAccruedInterest: string
}

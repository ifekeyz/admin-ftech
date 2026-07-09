export type VasService =
  | 'airtime'
  | 'data'
  | 'electricity'
  | 'cable'
  | 'betting'
  | 'bills'
  | 'exam_pins'

export type VasTxnStatus = 'success' | 'failed' | 'pending'

export type VasFlag =
  | 'velocity'
  | 'velocity_retry'
  | 'fanout'
  | 'out_of_pattern'
  | 'new_beneficiary'

export interface VasVelocity {
  count: number
  windowSeconds: number
}

export interface VasTransaction {
  id: string
  timestamp: string
  userId: string
  userName: string
  service: VasService
  biller: string
  beneficiary: string
  amount: string
  currency: string
  status: VasTxnStatus
  velocity: VasVelocity
  flag?: VasFlag
}

export type FraudRuleId =
  | 'velocity_burst'
  | 'rapid_retry'
  | 'amount_fanout'
  | 'out_of_pattern_flow'
  | 'new_beneficiary_spike'

export interface FraudRuleParam {
  key: string
  label: string
  value: number
  unit: string
}

export interface FraudRule {
  id: FraudRuleId
  name: string
  trigger: string
  params: FraudRuleParam[]
  action: string
  enabled: boolean
}

export type FraudActionType =
  | 'hold'
  | 'block-card'
  | 'place-pnd'
  | 'suspend-vas'
  | 'dismiss'
  | 'escalate'

export type FraudCaseStatus =
  | 'Open'
  | 'Investigating'
  | 'Escalated'
  | 'Resolved'

export interface FraudCase {
  id: string
  caseId: string
  txnId: string
  userName: string
  status: FraudCaseStatus
  assignedTo: string
}

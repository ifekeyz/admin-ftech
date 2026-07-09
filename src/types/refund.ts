export type RefundType = 'vas' | 'card' | 'transfer'

export type RefundStatus =
  | 'auto-approved'
  | 'pending-review'
  | 'approved'
  | 'on-hold-fraud'
  | 'rejected'

export interface RefundEligibility {
  debitCleared: boolean
  serviceFailed: boolean
  alreadyRefunded: boolean
}

export interface RefundAuditEntry {
  id: string
  text: string
}

export interface Refund {
  id: string
  originalTxnRef: string
  userName: string
  type: RefundType
  amount: string
  currency: string
  reason: string
  requestedAt: string
  status: RefundStatus
  idempotencyKey: string
  eligibility: RefundEligibility
  clawback: boolean
  audit: RefundAuditEntry[]
}

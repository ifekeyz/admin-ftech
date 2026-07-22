export const COMPLIANCE_TABS = ['Flagged Items', 'Cases'] as const
export type ComplianceTab = (typeof COMPLIANCE_TABS)[number]

export type CaseStatus = 'Open' | 'Investigating' | 'Escalated' | 'Resolved'

export interface CaseRow {
  id: string
  caseId: string
  ref: string
  user: string
  status: CaseStatus
  assignedTo: string
}

export interface CaseActivityItem {
  id: string
  text: string
}

export interface CaseDetail {
  id: string
  caseId: string
  ref: string
  transaction: {
    amount: string
    fees: string
    vat: string
    netAmount: string
    channel: string
    status: string
    timestamp: string
  }
  providerResponse: string
  activity: CaseActivityItem[]
}

export const OFFICERS = ['Admin 1', 'Admin 2', 'Admin 3'] as const

export const CASES: CaseRow[] = [
  {
    id: '1',
    caseId: 'CASE001',
    ref: 'TXN12345',
    user: 'John Doe',
    status: 'Open',
    assignedTo: 'Unassigned',
  },
  {
    id: '2',
    caseId: 'CASE001',
    ref: 'TXN12345',
    user: 'Aisha B',
    status: 'Investigating',
    assignedTo: 'Admin 1',
  },
  {
    id: '3',
    caseId: 'CASE001',
    ref: 'TXN12345',
    user: 'Musa A',
    status: 'Escalated',
    assignedTo: 'Admin 2',
  },
]

export const CASES_TOTAL = 234
export const CASES_PAGE_SIZE = 6

function buildCaseDetail(id: string, caseId: string, ref: string): CaseDetail {
  return {
    id,
    caseId,
    ref,
    transaction: {
      amount: '₦20,000',
      fees: '₦100',
      vat: '₦7.50',
      netAmount: '₦19,892.50',
      channel: 'Bank Transfer',
      status: 'Successful',
      timestamp: '12 Mar 2026, 10:45 AM',
    },
    providerResponse: 'Transaction completed successfully',
    activity: [
      { id: 'a1', text: 'Case created — System — 12 Mar' },
      { id: 'a2', text: 'Assigned to Admin 1 — 12 Mar' },
      { id: 'a3', text: 'Note added — "Suspicious large transfer" — 12 Mar' },
      { id: 'a4', text: 'Escalated — 13 Mar' },
    ],
  }
}

export function getCaseFromCase(row: CaseRow): CaseDetail {
  return buildCaseDetail(row.id, row.caseId, row.ref)
}

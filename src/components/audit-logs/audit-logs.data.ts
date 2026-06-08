export interface AuditRow {
  id: string
  timestamp: string
  user: string
  action: string
  module: string
}

export interface AuditDetail {
  id: string
  action: string
  user: string
  timestamp: string
  module: string
  actionLabel: string
  beforeStatus: string
  afterStatus: string
  additionalInfo: string
}

export const AUDIT_ACTIONS = [
  'Wallet Frozen',
  'Loan Approved',
  'KYC Rejected',
] as const

export const AUDIT_LOGS: AuditRow[] = [
  {
    id: '1',
    timestamp: '12 Mar 10:45 AM',
    user: 'Admin 1',
    action: 'Wallet Frozen',
    module: 'Wallet',
  },
  {
    id: '2',
    timestamp: '12 Mar 10:45 AM',
    user: 'Admin 2',
    action: 'Loan Approved',
    module: 'Loans',
  },
  {
    id: '3',
    timestamp: '12 Mar 10:45 AM',
    user: 'Admin 1',
    action: 'KYC Rejected',
    module: 'KYC',
  },
  {
    id: '4',
    timestamp: '12 Mar 10:45 AM',
    user: 'Admin 3',
    action: 'Wallet Frozen',
    module: 'Wallet',
  },
  {
    id: '5',
    timestamp: '12 Mar 10:45 AM',
    user: 'Admin 1',
    action: 'KYC Rejected',
    module: 'KYC',
  },
]

export function getAuditDetail(row: AuditRow): AuditDetail {
  return {
    id: row.id,
    action: row.action,
    user: row.user,
    timestamp: '12 Mar 2026, 10:45 AM',
    module: row.module,
    actionLabel: 'Freeze Wallet',
    beforeStatus: 'Active',
    afterStatus: 'Frozen',
    additionalInfo: 'Suspicious activity detected',
  }
}

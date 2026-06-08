export type AdminStatus = 'Active' | 'Inactive'

export const ADMIN_ROLES = [
  'Super Admin',
  'Operations',
  'Compliance',
  'Customer Support',
  'Finance',
] as const

export type AdminRole = (typeof ADMIN_ROLES)[number]

export const ADMIN_STATUSES = ['Active', 'Inactive'] as const

export interface AdminRow {
  id: string
  name: string
  email: string
  role: AdminRole
  status: AdminStatus
}

export interface AdminDetail {
  id: string
  name: string
  email: string
  role: AdminRole
  status: AdminStatus
}

export const ADMINS: AdminRow[] = [
  {
    id: '1',
    name: 'John Admin',
    email: 'john@company.com',
    role: 'Super Admin',
    status: 'Active',
  },
  {
    id: '2',
    name: 'Aisha Ops',
    email: 'aisha@company.com',
    role: 'Operations',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Musa Comp',
    email: 'musa@company.com',
    role: 'Compliance',
    status: 'Inactive',
  },
  {
    id: '4',
    name: 'Aisha Ops',
    email: 'aisha@company.com',
    role: 'Customer Support',
    status: 'Active',
  },
  {
    id: '5',
    name: 'Aisha Ops',
    email: 'aisha@company.com',
    role: 'Finance',
    status: 'Active',
  },
]

export function getAdminDetail(row: AdminRow): AdminDetail {
  return {
    id: row.id,
    name: row.name,
    email: 'john@dasamonie.com',
    role: row.role,
    status: row.status,
  }
}

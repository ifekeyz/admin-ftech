export type AdminRole = 'super_admin' | 'support_admin' | 'admin'

export type AdminStatus = 'invited' | 'active' | 'suspended'

export interface Admin {
  _id: string
  fullName: string
  email: string
  role: AdminRole
  status: AdminStatus
  permissions?: string[]
  createdBy?: string
  lastLoginAt?: string
  createdAt?: string
  updatedAt?: string
}

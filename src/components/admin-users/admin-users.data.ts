import type { AdminRole, AdminStatus } from '@/types/admin'

export const ADMIN_ROLE_LABEL: Record<AdminRole, string> = {
  super_admin: 'Super Admin',
  support_admin: 'Support Admin',
  admin: 'Admin',
}

export const ADMIN_ROLE_OPTIONS: { value: AdminRole; label: string }[] = [
  { value: 'super_admin', label: ADMIN_ROLE_LABEL.super_admin },
  { value: 'support_admin', label: ADMIN_ROLE_LABEL.support_admin },
  { value: 'admin', label: ADMIN_ROLE_LABEL.admin },
]

export const ADMIN_STATUS_LABEL: Record<AdminStatus, string> = {
  invited: 'Invited',
  active: 'Active',
  suspended: 'Suspended',
}

export const ADMIN_STATUS_COLOR: Record<AdminStatus, string> = {
  invited: 'text-[#F08C00]',
  active: 'text-[#2F9E44]',
  suspended: 'text-[#3A3A3A]',
}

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
  lastLoginAt: string | null
  createdAt: string | null
}

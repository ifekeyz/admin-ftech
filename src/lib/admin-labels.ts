import type { AdminRole, AdminStatus } from '@/types/admin'

export const ROLE_LABEL: Record<AdminRole, string> = {
  super_admin: 'Super Admin',
  support_admin: 'Support Admin',
  admin: 'Admin',
}

export const STATUS_LABEL: Record<AdminStatus, string> = {
  invited: 'Invited',
  active: 'Active',
  suspended: 'Suspended',
}

export function initialsOf(fullName: string): string {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
}

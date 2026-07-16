import type { Admin } from '@/types/admin'
import type { AdminRow, AdminDetail } from './admin-users.data'

export function mapAdminToRow(admin: Admin): AdminRow {
  return {
    id: admin._id,
    name: admin.fullName,
    email: admin.email,
    role: admin.role,
    status: admin.status,
  }
}

export function mapAdminToDetail(admin: Admin): AdminDetail {
  return {
    id: admin._id,
    name: admin.fullName,
    email: admin.email,
    role: admin.role,
    status: admin.status,
    lastLoginAt: admin.lastLoginAt ?? null,
    createdAt: admin.createdAt ?? null,
  }
}

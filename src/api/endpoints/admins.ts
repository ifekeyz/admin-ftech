import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type { Admin, AdminRole } from '@/types/admin'

export interface CreateAdminPayload {
  fullName: string
  email: string
  password: string
  role: AdminRole
}

export const adminsApi = {
  getAll: (params?: PaginationParams) =>
    client.get<never, Paginated<Admin>>('/get-all-admin', { params }),

  create: (payload: CreateAdminPayload) =>
    client.post<never, Admin>('/create', payload),
}

import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type { Admin } from '@/types/admin'

export const adminsApi = {
  getAll: (params?: PaginationParams) =>
    client.get<never, Paginated<Admin>>('/get-all-admin', { params }),
}

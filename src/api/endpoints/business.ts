import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type { BusinessListItem, BusinessUser } from '@/types/business'

export const businessApi = {
  getMinimal: (params?: PaginationParams) =>
    client.get<never, Paginated<BusinessListItem>>('/business-users', {
      params,
    }),

  getOne: (userId: string) =>
    client.get<never, BusinessUser>(`/business-users/${userId}`),
}

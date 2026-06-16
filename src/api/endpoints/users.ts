import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type { User } from '@/types/user'

export const usersApi = {
  getAll: (params?: PaginationParams) =>
    client.get<never, Paginated<User>>('/users/all', { params }),

  getOne: (userId: string) => client.get<never, User>(`/users/user/${userId}`),
}

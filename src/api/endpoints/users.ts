import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type {
  AccountsParams,
  EnablePndResult,
  RevokeAccess,
  RevokeAccessResult,
  RevokeDeviceResult,
  SafeHavenAccount,
  User,
  UserListItem,
  UserSummary,
} from '@/types/user'

interface SafeHavenAccountsRaw {
  statusCode: number
  message: string
  data: SafeHavenAccount[]
  pagination: {
    total: number
    pages: number
    page: string | number
    limit: string | number
  }
}

export const usersApi = {
  getMinimal: (params?: PaginationParams) =>
    client.get<never, Paginated<UserListItem>>('/users/minimal', { params }),

  getAll: (params?: PaginationParams) =>
    client.get<never, Paginated<User>>('/users/all', { params }),

  getOne: (userId: string) => client.get<never, User>(`/users/user/${userId}`),

  getSummary: (userId: string) =>
    client.get<never, UserSummary>(`/users/user/${userId}/summary`),

  getAccounts: async (
    params?: AccountsParams
  ): Promise<Paginated<SafeHavenAccount>> => {
    const raw = await client.get<never, SafeHavenAccountsRaw>(
      '/safehaven/accounts',
      { params }
    )
    return {
      items: raw.data,
      page: Number(raw.pagination.page),
      limit: Number(raw.pagination.limit),
      total: raw.pagination.total,
    }
  },

  revokeDevice: (userId: string, deviceId: string) =>
    client.patch<never, RevokeDeviceResult>(
      `/users/user/${userId}/devices/${deviceId}/revoke`
    ),

  revokeAccess: (userId: string, revokeAccess: RevokeAccess) =>
    client.patch<never, RevokeAccessResult>(
      `/users/user/${userId}/revoke-access`,
      { revokeAccess }
    ),

  enablePnd: (userId: string, block: boolean) =>
    client.patch<never, EnablePndResult>(`/users/enable/${userId}/pnd`, {
      block,
    }),
}

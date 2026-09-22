import { delay } from '@/api/mocks/delay'
import {
  createTestUserMock,
  deleteTestUserMock,
  listTestUsersMock,
} from '@/api/mocks/test-users.mock'
import type { Paginated, PaginationParams } from '@/types/api'
import type { CreateTestUserPayload, TestUser } from '@/types/test-user'

export const testUsersApi = {
  // TODO(api): swap to client.get<never, Paginated<TestUser>>('/settings/test-users', { params })
  getAll: async (params?: PaginationParams): Promise<Paginated<TestUser>> => {
    await delay()
    return listTestUsersMock(params)
  },

  // TODO(api): swap to client.post<never, TestUser>('/settings/test-users', payload)
  create: async (payload: CreateTestUserPayload): Promise<TestUser> => {
    await delay()
    return createTestUserMock(payload)
  },

  // TODO(api): swap to client.delete<never, null>(`/settings/test-users/${id}`)
  remove: async (id: string): Promise<null> => {
    await delay()
    deleteTestUserMock(id)
    return null
  },
}

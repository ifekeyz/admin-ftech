import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type {
  CreateTestUserPayload,
  TestUser,
  TesterLookupResult,
  UpdateTestUserPayload,
} from '@/types/test-user'

interface TestersListEnvelope {
  message: string
  testers: TestUser[]
  total: number
  page: number
  limit: number
  totalPages: number
}

interface TesterEnvelope {
  message: string
  tester: TestUser
}

export const testUsersApi = {
  getAll: async (params?: PaginationParams): Promise<Paginated<TestUser>> => {
    const envelope = await client.get<never, TestersListEnvelope>(
      '/internal-testers',
      { params },
    )
    return {
      items: envelope.testers,
      page: envelope.page,
      limit: params?.limit ?? envelope.limit,
      total: envelope.total,
    }
  },

  lookupByEmail: (email: string) =>
    client.get<never, TesterLookupResult>('/internal-testers/lookup/by-email', {
      params: { email },
    }),

  create: async (payload: CreateTestUserPayload): Promise<TestUser> => {
    const envelope = await client.post<never, TesterEnvelope>(
      '/internal-testers',
      payload,
    )
    return envelope.tester
  },

  update: async (
    id: string,
    payload: UpdateTestUserPayload,
  ): Promise<TestUser> => {
    const envelope = await client.patch<never, TesterEnvelope>(
      `/internal-testers/${id}`,
      payload,
    )
    return envelope.tester
  },

  remove: (id: string) => client.delete<never, null>(`/internal-testers/${id}`),
}

import { useAuthStore } from '@/stores/auth.store'
import type { Paginated, PaginationParams } from '@/types/api'
import type { CreateTestUserPayload, TestUser } from '@/types/test-user'

let testUsers: TestUser[] = [
  {
    id: 'tu_1',
    email: 'qa.lead@dasamonie.com',
    fullName: 'Amaka Obi',
    addedBy: 'system',
    createdAt: '2026-08-02T09:00:00.000Z',
  },
  {
    id: 'tu_2',
    email: 'beta.tester@dasamonie.com',
    fullName: 'Chinedu Eze',
    addedBy: 'system',
    createdAt: '2026-08-14T11:30:00.000Z',
  },
]

export function listTestUsersMock(
  params?: PaginationParams,
): Paginated<TestUser> {
  const page = params?.page ?? 1
  const limit = params?.limit ?? 20
  const search = params?.search?.trim().toLowerCase()

  const filtered = search
    ? testUsers.filter(
        (u) =>
          u.email.toLowerCase().includes(search) ||
          u.fullName.toLowerCase().includes(search),
      )
    : testUsers

  const start = (page - 1) * limit
  return {
    items: filtered.slice(start, start + limit),
    page,
    limit,
    total: filtered.length,
  }
}

export function createTestUserMock(payload: CreateTestUserPayload): TestUser {
  if (
    testUsers.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())
  ) {
    throw new Error('This email is already a test user.')
  }
  const user: TestUser = {
    id: `tu_${Date.now()}`,
    email: payload.email,
    fullName: payload.fullName,
    addedBy: useAuthStore.getState().admin?.email ?? 'unknown',
    createdAt: new Date().toISOString(),
  }
  testUsers = [user, ...testUsers]
  return user
}

export function deleteTestUserMock(id: string): void {
  testUsers = testUsers.filter((u) => u.id !== id)
}

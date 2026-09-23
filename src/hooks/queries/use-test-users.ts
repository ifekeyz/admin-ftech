import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { testUsersApi } from '@/api/endpoints/test-users'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'
import type { UpdateTestUserPayload } from '@/types/test-user'

export function useTestUsers(params?: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.testUsers.list(params),
    queryFn: () => testUsersApi.getAll(params),
  })
}

export function useLookupTester() {
  return useMutation({
    mutationFn: (email: string) => testUsersApi.lookupByEmail(email),
  })
}

export function useCreateTestUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: testUsersApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.testUsers.root() })
    },
  })
}

export function useUpdateTestUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: UpdateTestUserPayload
    }) => testUsersApi.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.testUsers.root() })
    },
  })
}

export function useDeleteTestUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => testUsersApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.testUsers.root() })
    },
  })
}

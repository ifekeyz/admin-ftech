import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { usersApi } from '@/api/endpoints/users'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'

export function useUsers(params?: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.users.list(params),
    queryFn: () => usersApi.getAll(params),
    placeholderData: keepPreviousData,
  })
}

export function useUser(userId: string | null) {
  return useQuery({
    queryKey: queryKeys.users.detail(userId ?? ''),
    queryFn: () => usersApi.getOne(userId as string),
    enabled: Boolean(userId),
  })
}

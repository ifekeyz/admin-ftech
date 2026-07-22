import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { businessApi } from '@/api/endpoints/business'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'

export function useBusinessUsers(params?: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.business.minimal(params),
    queryFn: () => businessApi.getMinimal(params),
    placeholderData: keepPreviousData,
  })
}

export function useBusinessUser(userId: string | null) {
  return useQuery({
    queryKey: queryKeys.business.detail(userId ?? ''),
    queryFn: () => businessApi.getOne(userId as string),
    enabled: Boolean(userId),
  })
}

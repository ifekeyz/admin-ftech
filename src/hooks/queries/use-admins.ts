import { useQuery } from '@tanstack/react-query'
import { adminsApi } from '@/api/endpoints/admins'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'

export function useAdmins(params?: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.admins.list(params),
    queryFn: () => adminsApi.getAll(params),
  })
}

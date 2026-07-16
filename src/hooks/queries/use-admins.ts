import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminsApi } from '@/api/endpoints/admins'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'

export function useAdmins(params?: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.admins.list(params),
    queryFn: () => adminsApi.getAll(params),
  })
}

export function useCreateAdmin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: adminsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admins.root() })
    },
  })
}

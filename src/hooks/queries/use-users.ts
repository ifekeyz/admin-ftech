import {
  useMutation,
  useQuery,
  useQueryClient,
  keepPreviousData,
} from '@tanstack/react-query'
import { usersApi } from '@/api/endpoints/users'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'
import type { AccountsParams, RevokeAccess } from '@/types/user'

export function useUsers(params?: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.users.minimal(params),
    queryFn: () => usersApi.getMinimal(params),
    placeholderData: keepPreviousData,
  })
}

export function useAllUsers(params?: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.users.all(params),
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

export function useUserSummary(userId: string | null) {
  return useQuery({
    queryKey: queryKeys.users.summary(userId ?? ''),
    queryFn: () => usersApi.getSummary(userId as string),
    enabled: Boolean(userId),
  })
}

export function useAccounts(params?: AccountsParams) {
  return useQuery({
    queryKey: queryKeys.users.accounts(params),
    queryFn: () => usersApi.getAccounts(params),
    placeholderData: keepPreviousData,
  })
}

export function useRevokeDevice() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ userId, deviceId }: { userId: string; deviceId: string }) =>
      usersApi.revokeDevice(userId, deviceId),
    onSuccess: (_data, { userId }) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.users.summary(userId),
      })
    },
  })
}

export function useRevokeAccess() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      userId,
      revokeAccess,
    }: {
      userId: string
      revokeAccess: RevokeAccess
    }) => usersApi.revokeAccess(userId, revokeAccess),
    onSuccess: (_data, { userId }) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.users.summary(userId),
      })
      queryClient.invalidateQueries({
        queryKey: queryKeys.users.minimalRoot(),
      })
    },
  })
}

export function useEnablePnd() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ userId, block }: { userId: string; block: boolean }) =>
      usersApi.enablePnd(userId, block),
    onSuccess: (_data, { userId }) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.users.summary(userId),
      })
      queryClient.invalidateQueries({
        queryKey: queryKeys.users.detail(userId),
      })
      queryClient.invalidateQueries({
        queryKey: queryKeys.users.minimalRoot(),
      })
    },
  })
}

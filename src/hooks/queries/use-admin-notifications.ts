import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { adminNotificationsApi } from '@/api/endpoints/admin-notifications'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'
import type { UpdateAdminNotificationPayload } from '@/types/admin-notification'

export function useAdminNotifications(params?: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.adminNotifications.list(params),
    queryFn: () => adminNotificationsApi.getAll(params),
  })
}

export function useCreateAdminNotification() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: adminNotificationsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.adminNotifications.root(),
      })
    },
  })
}

export function useUpdateAdminNotification() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: UpdateAdminNotificationPayload
    }) => adminNotificationsApi.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.adminNotifications.root(),
      })
    },
  })
}

export function useDeleteAdminNotification() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => adminNotificationsApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.adminNotifications.root(),
      })
    },
  })
}

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { sleep } from '@/lib/utils'
import { pushNotificationsApi } from '@/api/endpoints/push-notifications'
import { SENT_NOTIFICATIONS } from '@/components/notifications/customer-notifications.data'
import type {
  SendNotificationPayload,
  SentNotification,
} from '@/types/customer-notification'

const SENT_QUERY_KEY = ['notifications', 'sent'] as const

export function useSentNotifications() {
  return useQuery({
    queryKey: SENT_QUERY_KEY,
    queryFn: async () => {
      await sleep(300)
      return SENT_NOTIFICATIONS
    },
  })
}

export function useSendNotification() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (
      payload: SendNotificationPayload,
    ): Promise<SentNotification> => {
      const recipientIds = payload.recipients?.map((r) => r.id) ?? []

      const result =
        payload.audience === 'all'
          ? await pushNotificationsApi.broadcast({
              title: payload.title,
              body: payload.body,
              type: payload.type,
            })
          : await pushNotificationsApi.send({
              ...(recipientIds.length === 1
                ? { userId: recipientIds[0] }
                : { userIds: recipientIds }),
              title: payload.title,
              body: payload.body,
              type: payload.type,
            })

      return {
        id: crypto.randomUUID(),
        title: payload.title,
        body: payload.body,
        audience: payload.audience,
        recipientCount:
          payload.audience === 'all'
            ? (result.queued ?? payload.totalCustomers ?? 0)
            : (result.sent ?? recipientIds.length),
        sentAt: new Date().toISOString(),
        recipients:
          payload.audience === 'selected' ? payload.recipients : undefined,
      }
    },
    onSuccess: (sent) => {
      queryClient.setQueryData<SentNotification[]>(SENT_QUERY_KEY, (prev) => [
        sent,
        ...(prev ?? []),
      ])
    },
  })
}

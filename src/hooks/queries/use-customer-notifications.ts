import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { sleep } from '@/lib/utils'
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
      await sleep(600)
      return {
        id: crypto.randomUUID(),
        title: payload.title,
        body: payload.body,
        audience: payload.audience,
        recipientCount:
          payload.audience === 'all'
            ? (payload.totalCustomers ?? 0)
            : (payload.recipients?.length ?? 0),
        sentAt: new Date().toISOString(),
        recipients:
          payload.audience === 'selected' ? payload.recipients : undefined,
      }
    },
    onSuccess: (sent) => {
      queryClient.setQueryData<SentNotification[]>(
        SENT_QUERY_KEY,
        (prev) => [sent, ...(prev ?? [])],
      )
    },
  })
}

import client from '@/api/client'
import type {
  BroadcastNotificationPayload,
  PushNotificationResult,
  SendNotificationApiPayload,
} from '@/types/customer-notification'

export const pushNotificationsApi = {
  send: (payload: SendNotificationApiPayload) =>
    client.post<never, PushNotificationResult>(
      '/push-notifications/send',
      payload
    ),

  broadcast: (payload: BroadcastNotificationPayload) =>
    client.post<never, PushNotificationResult>(
      '/push-notifications/broadcast',
      payload
    ),
}

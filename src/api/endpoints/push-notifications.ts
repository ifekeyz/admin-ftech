import client from '@/api/client'
import type {
  BroadcastNotificationPayload,
  PushNotificationResult,
  SendNotificationApiPayload,
} from '@/types/customer-notification'

interface PushNotificationEnvelope {
  success: boolean
  message: string
  data: PushNotificationResult
}

export const pushNotificationsApi = {
  send: async (
    payload: SendNotificationApiPayload
  ): Promise<PushNotificationResult> => {
    const envelope = await client.post<never, PushNotificationEnvelope>(
      '/push-notifications/send',
      payload
    )
    return envelope.data
  },

  broadcast: async (
    payload: BroadcastNotificationPayload
  ): Promise<PushNotificationResult> => {
    const envelope = await client.post<never, PushNotificationEnvelope>(
      '/push-notifications/broadcast',
      payload
    )
    return envelope.data
  },
}

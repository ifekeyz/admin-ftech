import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type {
  AdminNotification,
  CreateAdminNotificationPayload,
  UpdateAdminNotificationPayload,
} from '@/types/admin-notification'

interface AdminNotificationsListEnvelope {
  success: boolean
  message: string
  data: AdminNotification[]
  meta: { total: number; page: number; totalPages: number }
}

interface AdminNotificationEnvelope {
  success: boolean
  message: string
  data: AdminNotification
}

export const adminNotificationsApi = {
  getAll: async (
    params?: PaginationParams
  ): Promise<Paginated<AdminNotification>> => {
    const envelope = await client.get<never, AdminNotificationsListEnvelope>(
      '/admin-notifications',
      { params }
    )
    return {
      items: envelope.data,
      page: envelope.meta.page,
      limit: params?.limit ?? envelope.data.length,
      total: envelope.meta.total,
    }
  },

  getOne: async (id: string): Promise<AdminNotification> => {
    const envelope = await client.get<never, AdminNotificationEnvelope>(
      `/admin-notifications/${id}`
    )
    return envelope.data
  },

  create: async (
    payload: CreateAdminNotificationPayload
  ): Promise<AdminNotification> => {
    const envelope = await client.post<never, AdminNotificationEnvelope>(
      '/admin-notifications/create',
      payload
    )
    return envelope.data
  },

  update: async (
    id: string,
    payload: UpdateAdminNotificationPayload
  ): Promise<AdminNotification> => {
    const envelope = await client.patch<never, AdminNotificationEnvelope>(
      `/admin-notifications/${id}`,
      payload
    )
    return envelope.data
  },

  remove: (id: string) => client.delete<never, null>(`/admin-notifications/${id}`),
}

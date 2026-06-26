import client, { envelopeClient } from '@/api/client'
import type { Paginated } from '@/types/api'
import type { KycDocumentItem, ReviewKycResult } from '@/types/kyc'

export interface KycListParams {
  status?: string
  page?: number
  limit?: number
}

export interface ReviewKycBody {
  action: 'approve' | 'reject'
  reasonNotVerified?: string
}

interface KycListEnvelope {
  data: KycDocumentItem[]
  pagination: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export const kycApi = {
  getAll: async (
    params?: KycListParams
  ): Promise<Paginated<KycDocumentItem>> => {
    const envelope = await envelopeClient.get<never, KycListEnvelope>(
      '/users/kyc',
      { params }
    )
    return {
      items: envelope.data,
      page: envelope.pagination.page,
      limit: envelope.pagination.limit,
      total: envelope.pagination.total,
    }
  },

  getOne: (documentId: string) =>
    client.get<never, KycDocumentItem>(`/users/kyc/${documentId}`),

  review: (documentId: string, body: ReviewKycBody) =>
    client.patch<never, ReviewKycResult>(
      `/users/kyc/${documentId}/review`,
      body
    ),
}

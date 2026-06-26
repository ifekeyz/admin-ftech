import client from '@/api/client'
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

export const kycApi = {
  getAll: (params?: KycListParams) =>
    client.get<never, KycDocumentItem[]>('/users/kyc', { params }),

  getOne: (documentId: string) =>
    client.get<never, KycDocumentItem>(`/users/kyc/${documentId}`),

  review: (documentId: string, body: ReviewKycBody) => {
    const path =
      body.action === 'approve'
        ? `/users/kyc/${documentId}/review`
        : `/admin/kyc/${documentId}/review`
    return client.patch<never, ReviewKycResult>(path, body)
  },
}

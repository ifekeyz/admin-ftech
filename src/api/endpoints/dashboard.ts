import client from '@/api/client'
import type {
  TransactionVolumeParams,
  TransactionVolumeSummary,
} from '@/types/dashboard'

export const dashboardApi = {
  getTransactionVolume: (params?: TransactionVolumeParams) =>
    client.get<never, TransactionVolumeSummary>('/users/transaction-volume', {
      params,
    }),
}

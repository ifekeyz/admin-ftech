import client from '@/api/client'
import type {
  CapitalBaseSummary,
  CurrencyExposureEntry,
  CustomerActivitySummary,
  TodayVolumeSummary,
  TransactionVolumeParams,
  TransactionVolumeSummary,
} from '@/types/dashboard'

export const dashboardApi = {
  getTransactionVolume: (params?: TransactionVolumeParams) =>
    client.get<never, TransactionVolumeSummary>('/users/transaction-volume', {
      params,
    }),

  getCapitalBase: () =>
    client.get<never, CapitalBaseSummary>('/analytics/capital-base'),

  getCurrencyExposure: () =>
    client.get<never, CurrencyExposureEntry[]>('/analytics/currency-exposure'),

  getCustomerActivity: () =>
    client.get<never, CustomerActivitySummary>('/analytics/customer-activity'),

  getTodayVolume: () =>
    client.get<never, TodayVolumeSummary>('/analytics/today-volume'),
}

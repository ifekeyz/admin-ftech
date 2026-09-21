import client from '@/api/client'
import { delay } from '@/api/mocks/delay'
import { buildRevenueTrendResponse } from '@/api/mocks/revenue-trend.mock'
import type {
  CapitalBaseSummary,
  CurrencyExposureEntry,
  CustomerActivitySummary,
  TodayVolumeSummary,
  TransactionVolumeParams,
  TransactionVolumeSummary,
  CurrencyVolumeEntry,
  CurrencyVolumeParams,
  RevenueTrendParams,
  RevenueTrendResponse,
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

  getCurrencyVolume: (params?: CurrencyVolumeParams) =>
    client
      .get<
        never,
        { volumes: CurrencyVolumeEntry[] }
      >('/reports/currency-volume', { params })
      .then((response) => response.volumes),

  // TODO(api): swap to client.get<never, RevenueTrendResponse>('/analytics/revenue-trend', { params })
  getRevenueTrend: async (
    params: RevenueTrendParams,
  ): Promise<RevenueTrendResponse> => {
    await delay()
    return buildRevenueTrendResponse(params)
  },
}

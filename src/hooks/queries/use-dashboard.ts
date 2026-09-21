import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { dashboardApi } from '@/api/endpoints/dashboard'
import { queryKeys } from '@/api/query-keys'
import type {
  CurrencyVolumeParams,
  RevenueTrendParams,
  TransactionVolumeParams,
} from '@/types/dashboard'

export function useTransactionVolume(
  params?: TransactionVolumeParams,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: queryKeys.dashboard.transactionVolume(params),
    queryFn: () => dashboardApi.getTransactionVolume(params),
    placeholderData: keepPreviousData,
    enabled: options?.enabled,
  })
}

export function useCapitalBase(options?: { refetchInterval?: number }) {
  return useQuery({
    queryKey: queryKeys.dashboard.capitalBase(),
    queryFn: () => dashboardApi.getCapitalBase(),
    refetchInterval: options?.refetchInterval,
  })
}

export function useCurrencyExposure(options?: { refetchInterval?: number }) {
  return useQuery({
    queryKey: queryKeys.dashboard.currencyExposure(),
    queryFn: () => dashboardApi.getCurrencyExposure(),
    refetchInterval: options?.refetchInterval,
  })
}

export function useCustomerActivity(options?: { refetchInterval?: number }) {
  return useQuery({
    queryKey: queryKeys.dashboard.customerActivity(),
    queryFn: () => dashboardApi.getCustomerActivity(),
    refetchInterval: options?.refetchInterval,
  })
}

export function useTodayVolume(options?: { refetchInterval?: number }) {
  return useQuery({
    queryKey: queryKeys.dashboard.todayVolume(),
    queryFn: () => dashboardApi.getTodayVolume(),
    refetchInterval: options?.refetchInterval,
  })
}

export function useCurrencyVolume(params?: CurrencyVolumeParams) {
  return useQuery({
    queryKey: queryKeys.dashboardCurrency.volume(params),
    queryFn: () => dashboardApi.getCurrencyVolume(params),
    placeholderData: keepPreviousData,
  })
}

export function useRevenueTrend(params: RevenueTrendParams) {
  return useQuery({
    queryKey: queryKeys.dashboard.revenueTrend(params),
    queryFn: () => dashboardApi.getRevenueTrend(params),
    placeholderData: keepPreviousData,
  })
}

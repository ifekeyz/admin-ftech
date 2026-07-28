import { useQuery } from '@tanstack/react-query'
import { sleep } from '@/lib/utils'
import {
  CAPITAL_BASE,
  CURRENCY_EXPOSURE,
  CUSTOMER_ACTIVITY,
  getSegmentedVolume,
} from '@/components/dashboard/dashboard-insights.data'

const MOCK_DELAY_MS = 350

export function useCapitalBase() {
  return useQuery({
    queryKey: ['dashboard', 'capital-base'],
    queryFn: async () => {
      await sleep(MOCK_DELAY_MS)
      return CAPITAL_BASE
    },
  })
}

export function useCurrencyExposure() {
  return useQuery({
    queryKey: ['dashboard', 'currency-exposure'],
    queryFn: async () => {
      await sleep(MOCK_DELAY_MS)
      return CURRENCY_EXPOSURE
    },
  })
}

export function useCustomerActivity() {
  return useQuery({
    queryKey: ['dashboard', 'customer-activity'],
    queryFn: async () => {
      await sleep(MOCK_DELAY_MS)
      return CUSTOMER_ACTIVITY
    },
  })
}

export function useVolumeComparison() {
  return useQuery({
    queryKey: ['dashboard', 'volume-comparison'],
    queryFn: async () => {
      await sleep(MOCK_DELAY_MS)
      return {
        personal: getSegmentedVolume('personal'),
        business: getSegmentedVolume('business'),
      }
    },
  })
}

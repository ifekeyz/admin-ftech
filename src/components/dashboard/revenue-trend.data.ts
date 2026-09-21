import type { RevenueGranularity } from '@/types/dashboard'

export const GRANULARITY_TABS = ['Daily', 'Weekly', 'Monthly'] as const
export type GranularityTab = (typeof GRANULARITY_TABS)[number]

export const GRANULARITY_BY_TAB: Record<GranularityTab, RevenueGranularity> = {
  Daily: 'daily',
  Weekly: 'weekly',
  Monthly: 'monthly',
}

export const PREVIOUS_PERIOD_LABEL = 'vs previous period'

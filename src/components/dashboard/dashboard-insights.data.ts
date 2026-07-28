import { format } from 'date-fns'
import type {
  CapitalBaseSummary,
  CurrencyExposureEntry,
  CustomerActivitySummary,
  SegmentedVolumeSummary,
} from '@/types/dashboard'

export const CAPITAL_BASE: CapitalBaseSummary = {
  personal: 842_300_000,
  business: 1_286_750_000,
  currency: 'NGN',
}

export const CURRENCY_EXPOSURE: CurrencyExposureEntry[] = [
  { currency: 'USD', balance: 128_400.5, accountCount: 312 },
  { currency: 'GBP', balance: 46_212.75, accountCount: 98 },
  { currency: 'EUR', balance: 61_950.2, accountCount: 145 },
]

export const CUSTOMER_ACTIVITY: CustomerActivitySummary = {
  activeCount: 18_240,
  inactiveCount: 6_115,
  monthLabel: format(new Date(), 'MMMM yyyy'),
}

const PERSONAL_VOLUME: SegmentedVolumeSummary = {
  segment: 'personal',
  totalAmount: 182_400_000,
  totalCount: 24_310,
  categoryBreakdown: {
    transfer: { count: 14_210, totalAmount: 96_400_000 },
    vas: { count: 5_210, totalAmount: 18_900_000 },
    conversion: { count: 1_840, totalAmount: 22_100_000 },
    card: { count: 2_100, totalAmount: 31_000_000 },
    printing: { count: 620, totalAmount: 4_800_000 },
    other: { count: 330, totalAmount: 9_200_000 },
  },
  typeBreakdown: [
    { type: 'Bank Transfer', count: 12_100, totalAmount: 84_200_000 },
    { type: 'Bill Payment', count: 3_970, totalAmount: 35_500_000 },
    { type: 'FX Conversion', count: 1_840, totalAmount: 22_100_000 },
    { type: 'Card Payment', count: 2_100, totalAmount: 31_000_000 },
    { type: 'Airtime', count: 4_300, totalAmount: 9_600_000 },
  ],
}

const BUSINESS_VOLUME: SegmentedVolumeSummary = {
  segment: 'business',
  totalAmount: 341_950_000,
  totalCount: 9_845,
  categoryBreakdown: {
    transfer: { count: 5_120, totalAmount: 214_600_000 },
    vas: { count: 980, totalAmount: 12_400_000 },
    conversion: { count: 1_260, totalAmount: 58_300_000 },
    card: { count: 1_610, totalAmount: 42_150_000 },
    printing: { count: 480, totalAmount: 6_900_000 },
    other: { count: 395, totalAmount: 7_600_000 },
  },
  typeBreakdown: [
    { type: 'Bank Transfer', count: 4_980, totalAmount: 208_400_000 },
    { type: 'FX Conversion', count: 1_260, totalAmount: 58_300_000 },
    { type: 'Card Payment', count: 1_610, totalAmount: 42_150_000 },
    { type: 'Bill Payment', count: 1_030, totalAmount: 24_700_000 },
    { type: 'Airtime', count: 965, totalAmount: 8_400_000 },
  ],
}

const SEGMENTED_VOLUME: Record<
  'personal' | 'business',
  SegmentedVolumeSummary
> = {
  personal: PERSONAL_VOLUME,
  business: BUSINESS_VOLUME,
}

export function getSegmentedVolume(
  segment: 'personal' | 'business',
): SegmentedVolumeSummary {
  return SEGMENTED_VOLUME[segment]
}

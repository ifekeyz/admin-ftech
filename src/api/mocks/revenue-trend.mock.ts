import { addDays, format, parseISO } from 'date-fns'
import type {
  RevenueTrendParams,
  RevenueTrendResponse,
} from '@/types/dashboard'

/** Deterministic pseudo-random in [0, 1) so the dummy chart is stable. */
function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

function dailyRevenue(day: Date): number {
  const dayIndex = Math.floor(day.getTime() / 86_400_000)
  const weekday = day.getDay()
  const weekdayFactor = weekday === 0 || weekday === 6 ? 0.65 : 1
  const growth = 1 + (dayIndex % 365) / 900
  return Math.round(
    (380_000 + seeded(dayIndex) * 260_000) * weekdayFactor * growth,
  )
}

export function buildRevenueTrendResponse(
  params: RevenueTrendParams,
): RevenueTrendResponse {
  const from = parseISO(params.fromDate)
  const to = parseISO(params.toDate)
  const dailyRows: RevenueTrendResponse['dailyRevenue'] = []

  for (let day = from; day <= to; day = addDays(day, 1)) {
    const revenue = dailyRevenue(day)
    dailyRows.push({
      date: format(day, 'yyyy-MM-dd'),
      revenue,
      count: Math.round(revenue / 280),
    })
  }

  return { period: { ...params }, dailyRevenue: dailyRows }
}

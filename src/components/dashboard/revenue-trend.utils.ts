import {
  addDays,
  addMonths,
  differenceInCalendarDays,
  endOfMonth,
  endOfWeek,
  format,
  isValid,
  parseISO,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
  subWeeks,
} from 'date-fns'
import type {
  RevenueGranularity,
  RevenueTrendDailyEntry,
  RevenueTrendPoint,
  RevenueTrendSummary,
} from '@/types/dashboard'

const API_DATE = 'yyyy-MM-dd'
const WEEK_OPTIONS = { weekStartsOn: 1 } as const

export interface RevenueWindow {
  from: Date
  to: Date
}

/** The window shown on the chart: picked dates, else a default per granularity. */
export function resolveWindow(
  granularity: RevenueGranularity,
  fromDate?: Date,
  toDate?: Date,
): RevenueWindow {
  const to = toDate ?? new Date()
  if (fromDate) return { from: fromDate, to }
  if (granularity === 'daily') return { from: subDays(to, 29), to }
  if (granularity === 'weekly') {
    return { from: subWeeks(startOfWeek(to, WEEK_OPTIONS), 11), to }
  }
  return { from: subMonths(startOfMonth(to), 11), to }
}

/** The equal-length window right before `window`, used for the % change. */
export function previousWindow({ from, to }: RevenueWindow): RevenueWindow {
  const span = differenceInCalendarDays(to, from) + 1
  return { from: subDays(from, span), to: subDays(from, 1) }
}

function bucketBounds(
  granularity: RevenueGranularity,
  date: Date,
): [Date, Date] {
  if (granularity === 'daily') return [date, date]
  if (granularity === 'weekly') {
    return [startOfWeek(date, WEEK_OPTIONS), endOfWeek(date, WEEK_OPTIONS)]
  }
  return [startOfMonth(date), endOfMonth(date)]
}

function nextBucketStart(granularity: RevenueGranularity, start: Date): Date {
  if (granularity === 'daily') return addDays(start, 1)
  if (granularity === 'weekly') return addDays(start, 7)
  return addMonths(start, 1)
}

/**
 * Groups the API's daily rows into buckets for the chosen granularity, fills
 * empty days with 0, and derives the total and the change vs the previous window.
 * `rows` must cover the previous window as well as the current one.
 */
export function buildRevenueTrend(
  rows: RevenueTrendDailyEntry[],
  granularity: RevenueGranularity,
  window: RevenueWindow,
): RevenueTrendSummary {
  const byDate = new Map(rows.map((row) => [row.date, row]))
  const previous = previousWindow(window)

  const points: RevenueTrendPoint[] = []
  let cursor = bucketBounds(granularity, window.from)[0]
  while (cursor <= window.to) {
    const [bucketStart, bucketEnd] = bucketBounds(granularity, cursor)
    const start = bucketStart < window.from ? window.from : bucketStart
    const end = bucketEnd > window.to ? window.to : bucketEnd

    let revenue = 0
    let transactionCount = 0
    for (let day = start; day <= end; day = addDays(day, 1)) {
      const row = byDate.get(format(day, API_DATE))
      revenue += row?.revenue ?? 0
      transactionCount += row?.count ?? 0
    }

    points.push({
      periodStart: format(start, API_DATE),
      periodEnd: format(end, API_DATE),
      revenue,
      transactionCount,
    })
    cursor = nextBucketStart(granularity, bucketStart)
  }

  const totalRevenue = points.reduce((sum, point) => sum + point.revenue, 0)
  const previousFrom = format(previous.from, API_DATE)
  const previousTo = format(previous.to, API_DATE)
  const previousPeriodRevenue = rows
    .filter((row) => row.date >= previousFrom && row.date <= previousTo)
    .reduce((sum, row) => sum + row.revenue, 0)

  const changePercentage =
    previousPeriodRevenue > 0
      ? Number(
          (
            ((totalRevenue - previousPeriodRevenue) / previousPeriodRevenue) *
            100
          ).toFixed(1),
        )
      : 0

  return { totalRevenue, previousPeriodRevenue, changePercentage, points }
}

export function toApiDate(date: Date): string {
  return format(date, API_DATE)
}

export function formatPointLabel(
  point: RevenueTrendPoint,
  granularity: RevenueGranularity,
): string {
  const start = parseISO(point.periodStart)
  if (!isValid(start)) return point.periodStart
  if (granularity === 'monthly') return format(start, 'MMM yyyy')
  if (granularity === 'weekly') return `Wk of ${format(start, 'd MMM')}`
  return format(start, 'd MMM')
}

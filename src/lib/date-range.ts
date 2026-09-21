import { format } from 'date-fns'
import type { Matcher } from 'react-day-picker'

export function fromDateMatchers(toDate?: Date): Matcher | Matcher[] {
  const notFuture: Matcher = { after: new Date() }
  return toDate ? [{ after: toDate }, notFuture] : notFuture
}

export function toDateMatchers(fromDate?: Date): Matcher | Matcher[] {
  const notFuture: Matcher = { after: new Date() }
  return fromDate ? [{ before: fromDate }, notFuture] : notFuture
}

export function toApiDate(date: Date): string
export function toApiDate(date?: Date): string | undefined
export function toApiDate(date?: Date): string | undefined {
  return date ? format(date, 'yyyy-MM-dd') : undefined
}

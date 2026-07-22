import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, formatDistanceToNow, isValid } from 'date-fns'

/**
 * Merge class names with Tailwind conflict resolution.
 * Use even if you're not using Tailwind — clsx + twMerge compose safely.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Build a typed query-string from an object.
 */
export function toQueryParams(params: Record<string, unknown>): string {
  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue
    if (Array.isArray(value)) {
      value.forEach((v) => search.append(key, String(v)))
    } else {
      search.set(key, String(value))
    }
  }
  const qs = search.toString()
  return qs ? `?${qs}` : ''
}

/**
 * Sleep helper for async flows (e.g. artificial delays in dev).
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Type-narrowing guard: asserts value is not null or undefined.
 */
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined
}

export function getInitials(name?: string | null): string {
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'A'
  const first = parts[0][0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

export const DASH = '—'

export function formatNaira(value?: number | null): string {
  if (value === null || value === undefined || Number.isNaN(value)) return DASH
  return `₦${value.toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export function formatNairaCompact(value?: number | null): string {
  if (value === null || value === undefined || Number.isNaN(value)) return DASH
  return `₦${new Intl.NumberFormat('en-NG', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)}`
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  NGN: '₦',
  USD: '$',
  EUR: '€',
  GBP: '£',
}

export function currencySymbol(currency: string): string {
  return CURRENCY_SYMBOLS[currency] ?? `${currency} `
}

export function formatCurrency(
  value: number | null | undefined,
  currency: string
): string {
  if (value === null || value === undefined || Number.isNaN(value)) return DASH
  return `${currencySymbol(currency)}${value.toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export function formatDayMonth(value?: string | null): string {
  if (!value) return DASH
  const date = new Date(value)
  return isValid(date) ? format(date, 'd MMM') : DASH
}

export function formatFullDate(value?: string | null): string {
  if (!value) return DASH
  const date = new Date(value)
  return isValid(date) ? format(date, 'd MMM yyyy') : DASH
}

export function formatDateTime(value?: string | null): string {
  if (!value) return DASH
  const date = new Date(value)
  return isValid(date) ? format(date, 'd MMM yyyy, hh:mm a') : DASH
}

export function formatTime(value?: string | null): string {
  if (!value) return DASH
  const date = new Date(value)
  return isValid(date) ? format(date, 'hh:mm a') : DASH
}

export function formatRelativeTime(value?: string | null): string {
  if (!value) return DASH
  const date = new Date(value)
  return isValid(date) ? formatDistanceToNow(date, { addSuffix: true }) : DASH
}

export function formatSlug(value?: string | null): string {
  if (!value) return DASH
  return value.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export function maskSensitive(value?: string | null, visible = 4): string {
  if (!value) return DASH
  const trimmed = value.trim()
  if (trimmed.length === 0) return DASH
  if (trimmed.length <= visible) return '•'.repeat(trimmed.length)
  return '•'.repeat(trimmed.length - visible) + trimmed.slice(-visible)
}

import { isAxiosError } from 'axios'
import type { ApiError } from '@/types/api'

const DEFAULT_MESSAGE = 'Something went wrong. Please try again.'

export function getApiMessage(
  error: unknown,
  fallback = DEFAULT_MESSAGE
): string {
  if (isAxiosError<ApiError>(error)) {
    return error.response?.data?.message ?? error.message ?? fallback
  }
  if (error instanceof Error) return error.message
  return fallback
}

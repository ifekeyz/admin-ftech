import { isAxiosError } from 'axios'

const DEFAULT_MESSAGE = 'Something went wrong. Please try again.'

const NETWORK_MESSAGE =
  'Unable to reach the server. Please check your connection and try again.'

const TIMEOUT_MESSAGE = 'The request timed out. Please try again.'

const STATUS_MESSAGE: Record<number, string> = {
  400: 'We were unable to process your request. Please review your details and try again.',
  401: 'Your session has expired. Please log in again.',
  403: 'You do not have permission to perform this action.',
  404: 'We could not find what you were looking for.',
  408: TIMEOUT_MESSAGE,
  409: 'This action could not be completed due to a conflict. Please refresh and try again.',
  422: 'Some of the information provided is invalid. Please review and try again.',
  429: 'Too many requests. Please wait a moment and try again.',
  500: 'Something went wrong on our end. Please try again shortly.',
  502: 'The service is temporarily unavailable. Please try again shortly.',
  503: 'The service is temporarily unavailable. Please try again shortly.',
  504: 'The server took too long to respond. Please try again shortly.',
}

function serverMessage(data: unknown): string | null {
  if (!data || typeof data !== 'object') return null
  const { message, errors } = data as { message?: unknown; errors?: unknown }

  const base = typeof message === 'string' ? message.trim() : ''
  const detail = typeof errors === 'string' ? errors.trim() : ''

  if (base && detail && !base.includes(detail)) {
    return `${base}. ${detail}${/[.!?]$/.test(detail) ? '' : '.'}`
  }
  return base || detail || null
}

export function getApiMessage(
  error: unknown,
  fallback = DEFAULT_MESSAGE,
): string {
  if (isAxiosError(error)) {
    if (!error.response) {
      return error.code === 'ECONNABORTED' ? TIMEOUT_MESSAGE : NETWORK_MESSAGE
    }

    return (
      serverMessage(error.response.data) ??
      STATUS_MESSAGE[error.response.status] ??
      fallback
    )
  }

  return fallback
}

export function isOtpError(error: unknown): boolean {
  return /otp|code/i.test(getApiMessage(error, ''))
}

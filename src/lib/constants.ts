export const APP_NAME = import.meta.env.VITE_APP_TITLE ?? 'Dasamonie Admin'

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api'

export const AUTH_API_BASE_URL =
  import.meta.env.VITE_AUTH_API_BASE_URL ?? 'http://localhost:8080/api'

export const API_KEY = import.meta.env.VITE_API_KEY ?? ''

export const AFFILIATE_APP_URL = (
  import.meta.env.VITE_AFFILIATE_APP_URL ?? 'https://field.agent.dasamonie.com'
).replace(/\/+$/, '')

export const QUERY_STALE_TIME = 5 * 60 * 1000 // 5 minutes

export const QUERY_RETRY_COUNT = 1

export const OTP_RESEND_COOLDOWN_SECONDS = 30

export const IDLE_TIMEOUT_MS = 60 * 60 * 1000 // 1 hour

export const IDLE_WARNING_MS = 60 * 1000 // 1 minute

export const AUTH_TOKEN_KEY = 'dasamonie_access_token'

export const REFRESH_TOKEN_KEY = 'dasamonie_refresh_token'

export const TRANSFER_LINK_BASE_URL =
  import.meta.env.VITE_TRANSFER_LINK_BASE_URL ??
  'https://dasamonie.com/transfer/mobile/qrcode/'

export const DASHBOARD_INSIGHTS_POLL_INTERVAL_MS = 60 * 1000 // 1 minute

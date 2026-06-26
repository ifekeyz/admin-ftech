import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import type { ApiError, ApiResponse } from '@/types/api'
import type { RefreshTokenResponse } from '@/types/auth'
import { API_BASE_URL, API_KEY, AUTH_API_BASE_URL } from '@/lib/constants'
import { useAuthStore } from '@/stores/auth.store'

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean }

const NO_REFRESH_PATHS = [
  '/login',
  '/login/verify-otp',
  '/login/resend-otp',
  '/refresh-token',
  '/forgot-password',
  '/reset-password',
]

function isNoRefreshPath(url?: string): boolean {
  if (!url) return false
  return NO_REFRESH_PATHS.some((p) => url.includes(p))
}

function redirectToLogin(): void {
  if (window.location.pathname !== '/login') {
    window.location.href = '/login'
  }
}

const refreshClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    ...(API_KEY ? { 'x-api-key': API_KEY } : {}),
  },
  timeout: 30_000,
})

let refreshInFlight: Promise<string | null> | null = null

async function performRefresh(): Promise<string | null> {
  const { refreshToken, setAccessToken, clearSession } = useAuthStore.getState()
  if (!refreshToken) return null

  try {
    const res = await refreshClient.post<ApiResponse<RefreshTokenResponse>>(
      '/refresh-token',
      { refreshToken }
    )
    const newToken = res.data.data.token
    setAccessToken(newToken)
    return newToken
  } catch {
    clearSession()
    return null
  }
}

function refreshAccessToken(): Promise<string | null> {
  if (!refreshInFlight) {
    refreshInFlight = performRefresh().finally(() => {
      refreshInFlight = null
    })
  }
  return refreshInFlight
}

function createClient(baseURL: string, unwrapData = true): AxiosInstance {
  const instance = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
      ...(API_KEY ? { 'x-api-key': API_KEY } : {}),
    },
    timeout: 30_000,
  })

  instance.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  instance.interceptors.response.use(
    (response) => {
      const body = response.data as ApiResponse
      const result = unwrapData ? body.data : body
      return result as unknown as AxiosResponse
    },
    async (error: AxiosError<ApiError>) => {
      const original = error.config as RetriableConfig | undefined
      const status = error.response?.status

      if (
        status !== 401 ||
        !original ||
        original._retry ||
        isNoRefreshPath(original.url)
      ) {
        if (status === 401) {
          useAuthStore.getState().clearSession()
          redirectToLogin()
        }
        return Promise.reject(error)
      }

      original._retry = true
      const newToken = await refreshAccessToken()

      if (!newToken) {
        redirectToLogin()
        return Promise.reject(error)
      }

      original.headers.Authorization = `Bearer ${newToken}`
      return instance(original)
    }
  )

  return instance
}

const client = createClient(API_BASE_URL)

export const envelopeClient = createClient(API_BASE_URL, false)

export const authClient = createClient(AUTH_API_BASE_URL)

export default client

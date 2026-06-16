import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosResponse,
} from 'axios'
import type { ApiError, ApiResponse } from '@/types/api'
import { API_BASE_URL, API_KEY, AUTH_API_BASE_URL } from '@/lib/constants'
import { useAuthStore } from '@/stores/auth.store'

function createClient(baseURL: string): AxiosInstance {
  const instance = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
      ...(API_KEY ? { 'x-api-key': API_KEY } : {}),
    },
    timeout: 30_000,
  })

  instance.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  instance.interceptors.response.use(
    (response) => {
      const body = response.data as ApiResponse
      return body.data as unknown as AxiosResponse
    },
    (error: AxiosError<ApiError>) => {
      if (error.response?.status === 401) {
        useAuthStore.getState().clearSession()
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
      }
      return Promise.reject(error)
    }
  )

  return instance
}

const client = createClient(API_BASE_URL)

export const authClient = createClient(AUTH_API_BASE_URL)

export default client

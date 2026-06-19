import type { AxiosError } from 'axios'

export interface ApiResponse<T = unknown> {
  data: T
  message: string
  success: boolean
}

export interface ApiError {
  message: string
  success?: boolean
  status?: number
  errors?: Record<string, string[]> | null
}

export type QueryError = AxiosError<ApiError>

export interface Paginated<T> {
  items: T[]
  page: number
  limit: number
  total: number
}

export interface PaginationParams {
  page?: number
  limit?: number
  search?: string
}

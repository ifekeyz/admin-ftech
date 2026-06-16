import type { Admin } from './admin'

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  admin: Admin
}

import client from '@/api/client'
import type { LoginPayload, LoginResponse } from '@/types/auth'

export const authApi = {
  login: (payload: LoginPayload) =>
    client.post<never, LoginResponse>('/login', payload),
}

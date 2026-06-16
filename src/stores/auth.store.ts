import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AUTH_TOKEN_KEY } from '@/lib/constants'
import type { Admin } from '@/types/admin'

interface AuthState {
  token: string | null
  admin: Admin | null
  isAuthenticated: boolean
  setSession: (token: string, admin: Admin) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      admin: null,
      isAuthenticated: false,
      setSession: (token, admin) =>
        set({ token, admin, isAuthenticated: true }),
      clearSession: () =>
        set({ token: null, admin: null, isAuthenticated: false }),
    }),
    { name: AUTH_TOKEN_KEY }
  )
)

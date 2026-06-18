import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AUTH_TOKEN_KEY } from '@/lib/constants'
import type { Admin } from '@/types/admin'
import type { AuthTokens } from '@/types/auth'

interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  admin: Admin | null
  isAuthenticated: boolean

  setSession: (tokens: AuthTokens, admin: Admin) => void
  setAccessToken: (accessToken: string) => void
  setAdmin: (admin: Admin) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      admin: null,
      isAuthenticated: false,

      setSession: (tokens, admin) =>
        set({
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          admin,
          isAuthenticated: true,
        }),

      setAccessToken: (accessToken) =>
        set({ accessToken, isAuthenticated: true }),

      setAdmin: (admin) => set({ admin }),

      clearSession: () =>
        set({
          accessToken: null,
          refreshToken: null,
          admin: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: AUTH_TOKEN_KEY,
      version: 1,
      migrate: () => undefined,
      partialize: (s) => ({
        accessToken: s.accessToken,
        refreshToken: s.refreshToken,
        admin: s.admin,
      }),
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as Partial<AuthState>
        return {
          ...current,
          ...saved,
          isAuthenticated: Boolean(saved.accessToken),
        }
      },
    }
  )
)

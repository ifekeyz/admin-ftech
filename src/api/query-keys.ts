export const queryKeys = {
  auth: {
    me: () => ['auth', 'me'] as const,
  },
  admins: {
    list: (params?: object) => ['admins', 'list', params ?? {}] as const,
  },
  users: {
    minimalRoot: () => ['users', 'minimal'] as const,
    minimal: (params?: object) =>
      [...queryKeys.users.minimalRoot(), params ?? {}] as const,
    all: (params?: object) => ['users', 'all', params ?? {}] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
    summary: (id: string) => ['users', 'summary', id] as const,
    accounts: (params?: object) => ['users', 'accounts', params ?? {}] as const,
  },
  transactions: {
    list: (params?: object) => ['transactions', 'list', params ?? {}] as const,
    detail: (id: string) => ['transactions', 'detail', id] as const,
  },
  kyc: {
    list: (params?: object) => ['kyc', 'list', params ?? {}] as const,
    detail: (id: string) => ['kyc', 'detail', id] as const,
  },
  wallets: {
    byEmail: (email: string) => ['wallets', 'by-email', email] as const,
  },
  adminNotifications: {
    list: (params?: object) =>
      ['admin-notifications', 'list', params ?? {}] as const,
    detail: (id: string) => ['admin-notifications', 'detail', id] as const,
  },
} as const

export const queryKeys = {
  auth: {
    me: () => ['auth', 'me'] as const,
  },
  admins: {
    list: (params?: object) => ['admins', 'list', params ?? {}] as const,
  },
  users: {
    minimal: (params?: object) => ['users', 'minimal', params ?? {}] as const,
    all: (params?: object) => ['users', 'all', params ?? {}] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
    summary: (id: string) => ['users', 'summary', id] as const,
    accounts: (params?: object) => ['users', 'accounts', params ?? {}] as const,
  },
} as const

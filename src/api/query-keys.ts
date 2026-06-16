export const queryKeys = {
  admins: {
    list: (params?: object) => ['admins', 'list', params ?? {}] as const,
  },
  users: {
    list: (params?: object) => ['users', 'list', params ?? {}] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
  },
} as const

export const queryKeys = {
  admins: {
    list: (params?: object) => ['admins', 'list', params ?? {}] as const,
  },
} as const

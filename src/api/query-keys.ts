export const queryKeys = {
  auth: {
    me: () => ['auth', 'me'] as const,
  },
  admins: {
    root: () => ['admins'] as const,
    list: (params?: object) =>
      [...queryKeys.admins.root(), 'list', params ?? {}] as const,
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
  business: {
    minimalRoot: () => ['business', 'minimal'] as const,
    minimal: (params?: object) =>
      [...queryKeys.business.minimalRoot(), params ?? {}] as const,
    detail: (id: string) => ['business', 'detail', id] as const,
  },
  cards: {
    root: () => ['cards'] as const,
    list: (params?: object) =>
      [...queryKeys.cards.root(), 'list', params ?? {}] as const,
    detail: (id: string) => [...queryKeys.cards.root(), 'detail', id] as const,
  },
  transactions: {
    list: (params?: object) => ['transactions', 'list', params ?? {}] as const,
    detail: (id: string) => ['transactions', 'detail', id] as const,
  },
  kyc: {
    root: () => ['kyc'] as const,
    list: (params?: object) =>
      [...queryKeys.kyc.root(), 'list', params ?? {}] as const,
    detail: (id: string) => [...queryKeys.kyc.root(), 'detail', id] as const,
  },
  wallets: {
    root: () => ['wallets'] as const,
    byEmail: (email: string) =>
      [...queryKeys.wallets.root(), 'by-email', email] as const,
    platformAccounts: () =>
      [...queryKeys.wallets.root(), 'platform-accounts'] as const,
  },
  customerNotifications: {
    sent: () => ['notifications', 'sent'] as const,
  },
  adminNotifications: {
    root: () => ['admin-notifications'] as const,
    list: (params?: object) =>
      [...queryKeys.adminNotifications.root(), 'list', params ?? {}] as const,
    detail: (id: string) =>
      [...queryKeys.adminNotifications.root(), 'detail', id] as const,
  },
  vasTransactions: {
    root: () => ['vas-transactions'] as const,
    list: (params?: object) =>
      [...queryKeys.vasTransactions.root(), 'list', params ?? {}] as const,
  },
  dashboard: {
    root: () => ['dashboard'] as const,
    transactionVolume: (params?: object) =>
      [
        ...queryKeys.dashboard.root(),
        'transaction-volume',
        params ?? {},
      ] as const,
    capitalBase: () => [...queryKeys.dashboard.root(), 'capital-base'] as const,
    currencyExposure: () =>
      [...queryKeys.dashboard.root(), 'currency-exposure'] as const,
    customerActivity: () =>
      [...queryKeys.dashboard.root(), 'customer-activity'] as const,
    todayVolume: () =>
      [...queryKeys.dashboard.root(), 'today-volume'] as const,
  },
  fraud: {
    root: () => ['fraud'] as const,
    logs: (params?: object) =>
      [...queryKeys.fraud.root(), 'logs', params ?? {}] as const,
  },
  registrations: {
    cacRoot: () => ['registrations', 'cac'] as const,
    cacList: (params?: object) =>
      [...queryKeys.registrations.cacRoot(), 'list', params ?? {}] as const,
    cacDetail: (id: string) =>
      [...queryKeys.registrations.cacRoot(), 'detail', id] as const,
    businessRoot: () => ['registrations', 'business'] as const,
    businessList: (params?: object) =>
      [
        ...queryKeys.registrations.businessRoot(),
        'list',
        params ?? {},
      ] as const,
    businessDetail: (id: string) =>
      [...queryKeys.registrations.businessRoot(), 'detail', id] as const,
    companyRoot: () => ['registrations', 'company'] as const,
    companyList: (params?: object) =>
      [...queryKeys.registrations.companyRoot(), 'list', params ?? {}] as const,
    companyDetail: (id: string) =>
      [...queryKeys.registrations.companyRoot(), 'detail', id] as const,
  },
  fieldAgents: {
    root: () => ['field-agents'] as const,
    report: (params?: object) =>
      [...queryKeys.fieldAgents.root(), 'report', params ?? {}] as const,
    staffUsers: (staffId: string, params?: object) =>
      [
        ...queryKeys.fieldAgents.root(),
        'staff-users',
        staffId,
        params ?? {},
      ] as const,
  },
} as const

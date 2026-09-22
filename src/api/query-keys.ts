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
    todayVolume: () => [...queryKeys.dashboard.root(), 'today-volume'] as const,
    revenueTrend: (params?: object) =>
      [...queryKeys.dashboard.root(), 'revenue-trend', params ?? {}] as const,
  },
  fraud: {
    root: () => ['fraud'] as const,
    logs: (params?: object) =>
      [...queryKeys.fraud.root(), 'logs', params ?? {}] as const,
    report: (params?: object) =>
      [...queryKeys.fraud.root(), 'report', params ?? {}] as const,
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
  agentReports: {
    root: () => ['agent-reports'] as const,
    list: (params?: object) =>
      [...queryKeys.agentReports.root(), 'list', params ?? {}] as const,
    detail: (staffId: string, params?: object) =>
      [
        ...queryKeys.agentReports.root(),
        'detail',
        staffId,
        params ?? {},
      ] as const,
  },
  agentKpi: {
    root: () => ['agent-kpi'] as const,
    summary: (params?: object) =>
      [...queryKeys.agentKpi.root(), 'summary', params ?? {}] as const,
    detail: (staffId: string, params?: object) =>
      [...queryKeys.agentKpi.root(), 'detail', staffId, params ?? {}] as const,
    top: (month?: string) =>
      [...queryKeys.agentKpi.root(), 'top', month ?? 'current'] as const,
  },
  agentPayouts: {
    root: () => ['agent-payouts'] as const,
    list: (params?: object) =>
      [...queryKeys.agentPayouts.root(), 'list', params ?? {}] as const,
  },
  transactionIssues: {
    root: () => ['transaction-issues'] as const,
    heldFunds: (params?: object) =>
      [
        ...queryKeys.transactionIssues.root(),
        'held-funds',
        params ?? {},
      ] as const,
  },
  emailCampaigns: {
    root: () => ['email-campaigns'] as const,
    list: (params?: object) =>
      [...queryKeys.emailCampaigns.root(), 'list', params ?? {}] as const,
    detail: (id: string) =>
      [...queryKeys.emailCampaigns.root(), 'detail', id] as const,
    logs: (id: string, params?: object) =>
      [...queryKeys.emailCampaigns.root(), 'logs', id, params ?? {}] as const,
  },
  softpos: {
    root: () => ['softpos'] as const,
    stats: (params?: object) =>
      [...queryKeys.softpos.root(), 'stats', params ?? {}] as const,
    customers: (params?: object) =>
      [...queryKeys.softpos.root(), 'customers', params ?? {}] as const,
  },
  providerBalances: {
    root: () => ['provider-balances'] as const,
    list: () => [...queryKeys.providerBalances.root(), 'list'] as const,
  },
  testUsers: {
    root: () => ['test-users'] as const,
    list: (params?: object) =>
      [...queryKeys.testUsers.root(), 'list', params ?? {}] as const,
  },
  featureFlags: {
    root: () => ['feature-flags'] as const,
    list: () => [...queryKeys.featureFlags.root(), 'list'] as const,
  },
  dashboardCurrency: {
    root: () => ['dashboard', 'currency-volume'] as const,
    volume: (params?: object) =>
      [...queryKeys.dashboardCurrency.root(), params ?? {}] as const,
  },
} as const

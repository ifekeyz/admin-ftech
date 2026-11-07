import { type ReactNode } from 'react'
import { createBrowserRouter, Outlet } from 'react-router-dom'
import LoginPage from '@/pages/auth/LoginPage'
import VerifyOtpPage from '@/pages/auth/VerifyOtpPage'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage'
import ResetPasswordPage from '@/pages/auth/ResetPasswordPage'
import DashboardPage from '@/pages/dashboard/DashboardPage'
import UsersPage from '@/pages/users/UsersPage'
import UserDetailPage from '@/pages/users/UserDetailPage'
import BusinessAccountsPage from '@/pages/users/BusinessAccountsPage'
import BusinessDetailPage from '@/pages/users/BusinessDetailPage'
import CardsPage from '@/pages/cards/CardsPage'
import SoftposOverviewPage from '@/pages/softpos/SoftposOverviewPage'
import SoftposMerchantsPage from '@/pages/softpos/SoftposMerchantsPage'
import KycPage from '@/pages/kyc/KycPage'
// import LoansPage from '@/pages/loans/LoansPage'
import CompliancePage from '@/pages/compliance/CompliancePage'
import AdminUsersPage from '@/pages/admin-users/AdminUsersPage'
import FieldAgentsPage from '@/pages/field-agents/FieldAgentsPage'
import FieldAgentDetailPage from '@/pages/field-agents/FieldAgentDetailPage'
import FieldAgentReportsPage from '@/pages/field-agents/FieldAgentReportsPage'
import RegisterStateManagerPage from '@/pages/field-agents/RegisterStateManagerPage'
import AuditLogsPage from '@/pages/audit-logs/AuditLogsPage'
import TransactionsPage from '@/pages/transactions/TransactionsPage'
import FailedPendingTransactionsPage from '@/pages/transactions/FailedPendingTransactionsPage'
import HeldFundsPage from '@/pages/transactions/HeldFundsPage'
import EmailCampaignsPage from '@/pages/notifications/EmailCampaignsPage'
import CreateEmailCampaignPage from '@/pages/notifications/CreateEmailCampaignPage'
import EmailCampaignDetailPage from '@/pages/notifications/EmailCampaignDetailPage'
import VasMonitorPage from '@/pages/transactions/VasMonitorPage'
import FeeConfigurationPage from '@/pages/settings/FeeConfigurationPage'
import FeatureFlagsPage from '@/pages/settings/FeatureFlagsPage'
import SystemConfigurationPage from '@/pages/settings/SystemConfigurationPage'
import EmailSettingsPage from '@/pages/settings/EmailSettingsPage'
import ProviderBalancesPage from '@/pages/settings/ProviderBalancesPage'
import TestUsersPage from '@/pages/settings/TestUsersPage'
import ProfilePage from '@/pages/profile/ProfilePage'
import ReportsPage from '@/pages/reports/ReportsPage'
import NotificationsPage from '@/pages/notifications/NotificationsPage'
import SavingsPortfolioPage from '@/pages/savings/SavingsPortfolioPage'
import SavingsUpcomingWithdrawalsPage from '@/pages/savings/SavingsUpcomingWithdrawalsPage'
import SavingsWithdrawalRequestsPage from '@/pages/savings/SavingsWithdrawalRequestsPage'
import SavingsProductDrilldownPage from '@/pages/savings/SavingsProductDrilldownPage'
import SavingsCustomer360Page from '@/pages/savings/SavingsCustomer360Page'
import CacRegistrationsPage from '@/pages/registrations/CacRegistrationsPage'
import BusinessRegistrationsPage from '@/pages/registrations/BusinessRegistrationsPage'
import CompanyRegistrationsPage from '@/pages/registrations/CompanyRegistrationsPage'
import NotFoundPage from '@/pages/NotFoundPage'
import { DashboardLayout, NAV_ITEMS } from '@/components/layout'
import { ProtectedRoute, GuestRoute } from '@/components/auth'
import { RootLayout } from './root-layout'
import { RouteErrorBoundary } from '@/components/ui/route-error-boundary'

const NESTED_PATHS = new Set([
  '/savings',
  '/users',
  '/transactions',
  '/settings',
  '/field-agents',
  '/registrations',
  '/notifications',
  '/softpos',
])

const PAGES: Record<string, ReactNode> = {
  '/': <DashboardPage />,
  '/cards': <CardsPage />,
  '/kyc': <KycPage />,
  // '/loans': <LoansPage />,
  '/compliance': <CompliancePage />,
  '/admin-users': <AdminUsersPage />,
  '/audit-logs': <AuditLogsPage />,
  '/reports': <ReportsPage />,
}

/**
 * Application route tree.
 *
 * React Router v7 with lazy routes is preferred for code splitting.
 * For now, static imports suffice; add `lazy` when pages grow.
 *
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <GuestRoute />,
        children: [
          { path: '/login', element: <LoginPage /> },
          { path: '/verify-otp', element: <VerifyOtpPage /> },
          { path: '/forgot-password', element: <ForgotPasswordPage /> },
          { path: '/reset-password', element: <ResetPasswordPage /> },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <DashboardLayout />,
            children: [
              ...NAV_ITEMS.filter((item) => !NESTED_PATHS.has(item.to)).map(
                (item) => {
                  const element = PAGES[item.to]
                  return item.to === '/'
                    ? { index: true, element }
                    : { path: item.to, element }
                },
              ),
              {
                path: '/users',
                element: <Outlet />,
                children: [
                  { index: true, element: <UsersPage /> },
                  { path: 'business', element: <BusinessAccountsPage /> },
                  {
                    path: 'business/:businessId',
                    element: <BusinessDetailPage />,
                  },
                  { path: ':userId', element: <UserDetailPage /> },
                ],
              },
              {
                path: '/transactions',
                element: <Outlet />,
                children: [
                  { index: true, element: <TransactionsPage /> },
                  {
                    path: 'failed-pending',
                    element: <FailedPendingTransactionsPage />,
                  },
                  { path: 'held-funds', element: <HeldFundsPage /> },
                  { path: 'vas', element: <VasMonitorPage /> },
                ],
              },
              {
                path: '/savings',
                element: <Outlet />,
                children: [
                  { index: true, element: <SavingsPortfolioPage /> },
                  {
                    path: 'upcoming-withdrawals',
                    element: <SavingsUpcomingWithdrawalsPage />,
                  },
                  {
                    path: 'withdrawal-requests',
                    element: <SavingsWithdrawalRequestsPage />,
                  },
                  {
                    path: 'products/:productId',
                    element: <SavingsProductDrilldownPage />,
                  },
                  {
                    path: 'customers/:customerId',
                    element: <SavingsCustomer360Page />,
                  },
                ],
              },
              {
                path: '/settings',
                element: <Outlet />,
                children: [
                  { index: true, element: <FeeConfigurationPage /> },
                  { path: 'feature-flags', element: <FeatureFlagsPage /> },
                  {
                    path: 'system-configuration',
                    element: <SystemConfigurationPage />,
                  },
                  { path: 'email', element: <EmailSettingsPage /> },
                  {
                    path: 'provider-balances',
                    element: <ProviderBalancesPage />,
                  },
                  { path: 'test-users', element: <TestUsersPage /> },
                ],
              },
              {
                path: '/field-agents',
                element: <Outlet />,
                children: [
                  { index: true, element: <FieldAgentsPage /> },
                  { path: 'reports', element: <FieldAgentReportsPage /> },
                  {
                    path: 'register-state-manager',
                    element: <RegisterStateManagerPage />,
                  },
                  { path: ':staffId', element: <FieldAgentDetailPage /> },
                ],
              },
              {
                path: '/registrations',
                element: <Outlet />,
                children: [
                  { index: true, element: <CacRegistrationsPage /> },
                  { path: 'business', element: <BusinessRegistrationsPage /> },
                  { path: 'company', element: <CompanyRegistrationsPage /> },
                ],
              },
              {
                path: '/softpos',
                element: <Outlet />,
                children: [
                  { index: true, element: <SoftposOverviewPage /> },
                  { path: 'merchants', element: <SoftposMerchantsPage /> },
                ],
              },
              {
                path: '/notifications',
                element: <Outlet />,
                children: [
                  { index: true, element: <NotificationsPage /> },
                  { path: 'email-campaigns', element: <EmailCampaignsPage /> },
                  {
                    path: 'email-campaigns/new',
                    element: <CreateEmailCampaignPage />,
                  },
                  {
                    path: 'email-campaigns/:campaignId',
                    element: <EmailCampaignDetailPage />,
                  },
                ],
              },
              { path: '/profile', element: <ProfilePage /> },
            ],
          },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

import { type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import LoginPage from '@/pages/auth/LoginPage'
import VerifyOtpPage from '@/pages/auth/VerifyOtpPage'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage'
import ResetPasswordPage from '@/pages/auth/ResetPasswordPage'
import DashboardPage from '@/pages/dashboard/DashboardPage'
import UsersPage from '@/pages/users/UsersPage'
import WalletsPage from '@/pages/wallets/WalletsPage'
import KycPage from '@/pages/kyc/KycPage'
import LoansPage from '@/pages/loans/LoansPage'
import CompliancePage from '@/pages/compliance/CompliancePage'
import AdminUsersPage from '@/pages/admin-users/AdminUsersPage'
import AuditLogsPage from '@/pages/audit-logs/AuditLogsPage'
import TransactionsPage from '@/pages/transactions/TransactionsPage'
import SettingsPage from '@/pages/settings/SettingsPage'
import ProfilePage from '@/pages/profile/ProfilePage'
import ReportsPage from '@/pages/reports/ReportsPage'
import PlaceholderPage from '@/pages/PlaceholderPage'
import { DashboardLayout, NAV_ITEMS } from '@/components/layout'
import { ProtectedRoute, GuestRoute } from '@/components/auth'
import { RootLayout } from './root-layout'

const PAGES: Record<string, ReactNode> = {
  '/': <DashboardPage />,
  '/users': <UsersPage />,
  '/wallets': <WalletsPage />,
  '/kyc': <KycPage />,
  '/loans': <LoansPage />,
  '/compliance': <CompliancePage />,
  '/admin-users': <AdminUsersPage />,
  '/audit-logs': <AuditLogsPage />,
  '/transactions': <TransactionsPage />,
  '/settings': <SettingsPage />,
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
              ...NAV_ITEMS.map((item) => {
                const element = PAGES[item.to] ?? <PlaceholderPage />
                return item.to === '/'
                  ? { index: true, element }
                  : { path: item.to, element }
              }),
              { path: '/profile', element: <ProfilePage /> },
            ],
          },
        ],
      },
    ],
  },
])

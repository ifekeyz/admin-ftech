import { createBrowserRouter } from 'react-router-dom'
import LoginPage from '@/pages/auth/LoginPage'
import VerifyOtpPage from '@/pages/auth/VerifyOtpPage'
import DashboardPage from '@/pages/dashboard/DashboardPage'
import PlaceholderPage from '@/pages/PlaceholderPage'
import { DashboardLayout, NAV_ITEMS } from '@/components/layout'

/**
 * Application route tree.
 *
 * React Router v7 with lazy routes is preferred for code splitting.
 * For now, static imports suffice; add `lazy` when pages grow.
 *
 */
export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/verify-otp',
    element: <VerifyOtpPage />,
  },
  {
    element: <DashboardLayout />,
    children: NAV_ITEMS.map((item) =>
      item.to === '/'
        ? { index: true, element: <DashboardPage /> }
        : { path: item.to, element: <PlaceholderPage /> },
    ),
  },
])

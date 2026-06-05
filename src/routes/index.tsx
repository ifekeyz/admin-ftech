import { createBrowserRouter } from 'react-router-dom'
import UnderConstruction from '../pages/UnderConstruction'
import LoginPage from '@/pages/auth/LoginPage'
import VerifyOtpPage from '@/pages/auth/VerifyOtpPage'

/**
 * Application route tree.
 *
 * React Router v7 with lazy routes is preferred for code splitting.
 * For now, static imports suffice; add `lazy` when pages grow.
 *
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <UnderConstruction />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/verify-otp',
    element: <VerifyOtpPage />,
  },
])

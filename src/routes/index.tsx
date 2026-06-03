import { createBrowserRouter, Navigate } from 'react-router-dom'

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
    element: <h2>Hello world</h2>,
  },
])

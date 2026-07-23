import { isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { ErrorFallbackView } from './error-fallback-view'

export function RouteErrorBoundary() {
  const error = useRouteError()

  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'An unknown error occurred.'

  return (
    <ErrorFallbackView
      message={message}
      onReset={() => window.location.assign('/')}
    />
  )
}

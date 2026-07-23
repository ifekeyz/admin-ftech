import type { FallbackProps } from 'react-error-boundary'
import { ErrorFallbackView } from './error-fallback-view'

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const message =
    error instanceof Error ? error.message : 'An unknown error occurred.'

  return <ErrorFallbackView message={message} onReset={resetErrorBoundary} />
}

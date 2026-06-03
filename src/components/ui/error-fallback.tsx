import type { FallbackProps } from 'react-error-boundary';

export function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  const message =
    error instanceof Error ? error.message : 'An unknown error occurred.';

  return (
    <div className="max-w-lg mx-auto mt-16 p-8 bg-white border border-gray-200 rounded-xl text-center" role="alert">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Something went wrong</h2>
      <pre className="bg-gray-50 p-4 rounded-lg my-4 text-sm text-left text-gray-700 overflow-x-auto">
        {message}
      </pre>
      <button
        onClick={resetErrorBoundary}
        className="px-6 py-2 bg-primary text-white rounded-lg cursor-pointer text-sm font-medium hover:bg-primary-light transition-colors"
      >
        Reload
      </button>
    </div>
  );
}

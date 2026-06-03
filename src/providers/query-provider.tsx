import { QueryClient, QueryCache } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import type { ApiError } from '@/types/api';
import { QUERY_STALE_TIME, QUERY_RETRY_COUNT } from '@/lib/constants';

function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: QUERY_STALE_TIME,
        retry: QUERY_RETRY_COUNT,
        refetchOnWindowFocus: false,
      },
      mutations: {
        retry: 0,
      },
    },
    queryCache: new QueryCache({
      onError: (error) => {
        const axiosError = error as AxiosError<ApiError>;
        // Log errors centrally; surface via toast in the UI layer.
        if (axiosError.response?.status && axiosError.response.status >= 500) {
          console.error('[Query Error]', axiosError.response.data);
        }
      },
    }),
  });
}

// Module-level singleton — created once, shared across the app.
export const queryClient = createQueryClient();

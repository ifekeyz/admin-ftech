import { useMutation, useQuery, useQueryClient, keepPreviousData } from '@tanstack/react-query'
import { transactionIssuesApi } from '@/api/endpoints/transaction-issues'
import { queryKeys } from '@/api/query-keys'
import type { HeldFundParams, ResolveHeldFundPayload } from '@/types/transaction-issue'

export function useHeldFunds(params?: HeldFundParams) {
  return useQuery({
    queryKey: queryKeys.transactionIssues.heldFunds(params),
    queryFn: () => transactionIssuesApi.getHeldFunds(params),
    placeholderData: keepPreviousData,
  })
}

export function useResolveHeldFund() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: ResolveHeldFundPayload) =>
      transactionIssuesApi.resolveHeldFund(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.transactionIssues.root() })
    },
  })
}

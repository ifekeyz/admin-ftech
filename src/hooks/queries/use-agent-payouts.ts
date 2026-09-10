import { useMutation, useQuery, useQueryClient, keepPreviousData } from '@tanstack/react-query'
import { agentPayoutsApi } from '@/api/endpoints/agent-payouts'
import { queryKeys } from '@/api/query-keys'
import type { AgentPayoutParams, CreateAgentPayoutPayload } from '@/types/agent-payout'

export function useAgentPayouts(
  params?: AgentPayoutParams,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: queryKeys.agentPayouts.list(params),
    queryFn: () => agentPayoutsApi.getAll(params),
    enabled: options?.enabled,
    placeholderData: keepPreviousData,
  })
}

export function useCreateAgentPayout() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateAgentPayoutPayload) => agentPayoutsApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.agentPayouts.root() })
    },
  })
}

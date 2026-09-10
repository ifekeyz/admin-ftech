import {
  useMutation,
  useQuery,
  useQueryClient,
  keepPreviousData,
} from '@tanstack/react-query'
import {
  fieldAgentsApi,
  type StaffUsersParams,
} from '@/api/endpoints/field-agents'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'
import type { ReassignFieldAgentPayload } from '@/types/field-agent'

export function useFieldAgentReport(
  params?: PaginationParams,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: queryKeys.fieldAgents.report(params),
    queryFn: () => fieldAgentsApi.getReport(params),
    placeholderData: keepPreviousData,
    enabled: options?.enabled,
  })
}

export function useFieldAgentStaffUsers(
  staffId: string | null,
  params?: StaffUsersParams
) {
  return useQuery({
    queryKey: queryKeys.fieldAgents.staffUsers(staffId ?? '', params),
    queryFn: () => fieldAgentsApi.getStaffUsers(staffId as string, params),
    enabled: Boolean(staffId),
    placeholderData: keepPreviousData,
  })
}

export function useReassignFieldAgent() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: ReassignFieldAgentPayload) =>
      fieldAgentsApi.reassignUser(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.fieldAgents.root() })
    },
  })
}

import { useQuery, keepPreviousData } from '@tanstack/react-query'
import {
  fieldAgentsApi,
  type StaffUsersParams,
} from '@/api/endpoints/field-agents'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'

export function useFieldAgentReport(params?: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.fieldAgents.report(params),
    queryFn: () => fieldAgentsApi.getReport(params),
    placeholderData: keepPreviousData,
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

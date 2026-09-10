import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type {
  FieldAgent,
  FieldAgentOnboardedUser,
  FieldAgentSummary,
  FieldAgentUserStats,
  ReassignFieldAgentPayload,
} from '@/types/field-agent'

interface FieldAgentPagination {
  total: number
  page: number
  limit: number
  totalPages: number
}

interface FieldAgentReportResponse {
  items: FieldAgent[]
  pagination: FieldAgentPagination
}

interface StaffUsersResponse {
  staff: FieldAgentSummary
  stats: FieldAgentUserStats
  items: FieldAgentOnboardedUser[]
  pagination: FieldAgentPagination
}

export interface StaffUsersParams extends PaginationParams {
  safeHavenOnly?: boolean
}

export interface StaffUsersResult extends Paginated<FieldAgentOnboardedUser> {
  staff: FieldAgentSummary
  stats: FieldAgentUserStats
}

export const fieldAgentsApi = {
  getReport: async (
    params?: PaginationParams,
  ): Promise<Paginated<FieldAgent>> => {
    const res = await client.get<never, FieldAgentReportResponse>(
      '/staff/report',
      { params },
    )
    return {
      items: res.items,
      page: res.pagination.page,
      limit: res.pagination.limit,
      total: res.pagination.total,
    }
  },

  getStaffUsers: async (
    staffId: string,
    params?: StaffUsersParams,
  ): Promise<StaffUsersResult> => {
    const res = await client.get<never, StaffUsersResponse>(
      `/staff/${staffId}/users`,
      { params },
    )
    return {
      staff: res.staff,
      stats: res.stats,
      items: res.items,
      page: res.pagination.page,
      limit: res.pagination.limit,
      total: res.pagination.total,
    }
  },

  reassignUser: ({ userId, newAccountManagerIdentity }: ReassignFieldAgentPayload) =>
    client.patch<never, { message: string }>(
      `/users/reassign/${userId}/reassign-field-agent`,
      { newAccountManagerIdentity },
    ),
}

import { envelopeClient } from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type {
  FieldAgent,
  FieldAgentOnboardedUser,
  FieldAgentSummary,
  FieldAgentUserStats,
} from '@/types/field-agent'

interface FieldAgentPagination {
  total: number
  page: number
  limit: number
  totalPages: number
}

interface FieldAgentListInner {
  data: FieldAgent[]
  pagination: FieldAgentPagination
}

interface FieldAgentListEnvelope {
  data: FieldAgentListInner
}

interface FieldAgentUsersInner {
  staff: FieldAgentSummary
  stats: FieldAgentUserStats
  data: FieldAgentOnboardedUser[]
  pagination: FieldAgentPagination
}

interface FieldAgentUsersEnvelope {
  data: FieldAgentUsersInner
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
    const envelope = await envelopeClient.get<never, FieldAgentListEnvelope>(
      '/staff/report',
      { params },
    )
    const inner = envelope.data
    return {
      items: inner.data,
      page: inner.pagination.page,
      limit: inner.pagination.limit,
      total: inner.pagination.total,
    }
  },

  getStaffUsers: async (
    staffId: string,
    params?: StaffUsersParams,
  ): Promise<StaffUsersResult> => {
    const envelope = await envelopeClient.get<never, FieldAgentUsersEnvelope>(
      `/staff/${staffId}/users`,
      { params },
    )
    const inner = envelope.data
    return {
      staff: inner.staff,
      stats: inner.stats,
      items: inner.data,
      page: inner.pagination.page,
      limit: inner.pagination.limit,
      total: inner.pagination.total,
    }
  },
}

import { envelopeClient } from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type {
  FieldAgent,
  FieldAgentOnboardedUser,
  FieldAgentSummary,
} from '@/types/field-agent'

interface FieldAgentPagination {
  total: number
  page: number
  limit: number
  totalPages: number
}

interface FieldAgentListEnvelope {
  data: FieldAgent[]
  pagination: FieldAgentPagination
}

interface FieldAgentUsersEnvelope {
  data: FieldAgentOnboardedUser[]
  staff: FieldAgentSummary
  pagination: FieldAgentPagination
}

export interface StaffUsersParams extends PaginationParams {
  safeHavenOnly?: boolean
}

export interface StaffUsersResult extends Paginated<FieldAgentOnboardedUser> {
  staff: FieldAgentSummary
}

export const fieldAgentsApi = {
  getReport: async (
    params?: PaginationParams,
  ): Promise<Paginated<FieldAgent>> => {
    const envelope = await envelopeClient.get<never, FieldAgentListEnvelope>(
      '/admin/staff/report',
      { params },
    )
    return {
      items: envelope.data,
      page: envelope.pagination.page,
      limit: envelope.pagination.limit,
      total: envelope.pagination.total,
    }
  },

  getStaffUsers: async (
    staffId: string,
    params?: StaffUsersParams,
  ): Promise<StaffUsersResult> => {
    const envelope = await envelopeClient.get<never, FieldAgentUsersEnvelope>(
      `/admin/staff/${staffId}/users`,
      { params },
    )
    return {
      staff: envelope.staff,
      items: envelope.data,
      page: envelope.pagination.page,
      limit: envelope.pagination.limit,
      total: envelope.pagination.total,
    }
  },
}

import { formatFullDate } from '@/lib/utils'
import { tierLabel } from '@/components/users/users.mappers'
import type { KycStage } from '@/types/user'
import type { FieldAgent, FieldAgentOnboardedUser } from '@/types/field-agent'
import type { FieldAgentRow, OnboardedUserRow } from './field-agents.data'

export function mapFieldAgentToRow(agent: FieldAgent): FieldAgentRow {
  return {
    id: agent._id,
    name: agent.fullName,
    position: agent.position,
    location: [agent.lga, agent.state].filter(Boolean).join(', '),
    phoneNumber: agent.phoneNumber,
    totalUsers: agent.stats.totalUsers,
    safeHavenUsers: agent.stats.safeHavenUsers,
    pendingUsers: agent.stats.pendingUsers,
    conversionRate: agent.stats.conversionRate,
  }
}

export function mapOnboardedUserToRow(
  user: FieldAgentOnboardedUser
): OnboardedUserRow {
  return {
    id: user._id,
    name: [user.firstName, user.lastName].filter(Boolean).join(' ') || user.email,
    email: user.email,
    phoneNumber: user.phoneNumber,
    kycTier: tierLabel(user.kycStage as KycStage),
    isCompleted: user.isCompleted,
    hasSafeHavenAccount: user.hasSafeHavenAccount,
    createdAt: formatFullDate(user.createdAt),
  }
}

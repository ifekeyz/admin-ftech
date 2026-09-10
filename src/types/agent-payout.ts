import type { Paginated } from '@/types/api'

export interface AgentPayout {
  _id: string
  staffId: string
  accountManagerIdentity: string
  amount: number
  reason: string
  note?: string
  status: string
  destinationAccountNumber?: string
  initiatedBy?: string
  transferReference?: string
  createdAt: string
  updatedAt?: string
  processedAt?: string
}

export interface CreateAgentPayoutPayload {
  staffId: string
  amount: number
  reason: string
  note?: string
}

export interface AgentPayoutParams {
  page?: number
  limit?: number
  staffId?: string
}

export type AgentPayoutList = Paginated<AgentPayout>

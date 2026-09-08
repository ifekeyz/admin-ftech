import type { Paginated } from '@/types/api'

export type CampaignTargetType = 'all' | 'selected'

export interface CampaignStats {
  total: number
  sent: number
  failed: number
  pending: number
}

export interface EmailCampaign {
  _id: string
  subject: string
  html: string
  targetType: CampaignTargetType
  targetUserIds?: string[]
  status: string
  stats: CampaignStats
  createdAt: string
  updatedAt?: string
}

export interface CreateEmailCampaignPayload {
  subject: string
  html: string
  targetType: CampaignTargetType
  targetUserIds?: string[]
}

export interface EmailCampaignParams {
  page?: number
  limit?: number
}

export type EmailCampaignList = Paginated<EmailCampaign>

export interface EmailCampaignLog {
  _id: string
  campaignId: string
  userId?: string | { _id: string; email: string }
  email: string
  status: string
  createdAt: string
  updatedAt?: string
  sentAt?: string
}

export interface EmailCampaignLogParams {
  page?: number
  limit?: number
  status?: string
}

export type EmailCampaignLogList = Paginated<EmailCampaignLog>

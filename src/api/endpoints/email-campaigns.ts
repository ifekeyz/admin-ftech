import client from '@/api/client'
import type {
  CreateEmailCampaignPayload,
  EmailCampaign,
  EmailCampaignList,
  EmailCampaignLogList,
  EmailCampaignLogParams,
  EmailCampaignParams,
} from '@/types/email-campaign'

interface CampaignResponse {
  message: string
  campaign: EmailCampaign
}

interface CampaignListResponse {
  message: string
  campaigns: EmailCampaign[]
  total: number
  page: number
  limit: number
}

interface CampaignLogsResponse {
  message: string
  logs: EmailCampaignLogList['items']
  total: number
  page: number
  limit: number
}

export const emailCampaignsApi = {
  create: (payload: CreateEmailCampaignPayload) =>
    client.post<never, CampaignResponse>('/email-campaigns', payload),

  getAll: async (params?: EmailCampaignParams): Promise<EmailCampaignList> => {
    const response = await client.get<never, CampaignListResponse>('/email-campaigns', {
      params,
    })
    return {
      items: response.campaigns,
      page: response.page,
      limit: response.limit,
      total: response.total,
    }
  },

  getOne: async (campaignId: string): Promise<EmailCampaign> => {
    const response = await client.get<never, CampaignResponse>(
      `/email-campaigns/${campaignId}`,
    )
    return response.campaign
  },

  getLogs: async (
    campaignId: string,
    params?: EmailCampaignLogParams,
  ): Promise<EmailCampaignLogList> => {
    const response = await client.get<never, CampaignLogsResponse>(
      `/email-campaigns/${campaignId}/logs`,
      { params },
    )
    return {
      items: response.logs,
      page: response.page,
      limit: response.limit,
      total: response.total,
    }
  },
}

import { useMutation, useQuery, useQueryClient, keepPreviousData } from '@tanstack/react-query'
import { emailCampaignsApi } from '@/api/endpoints/email-campaigns'
import { queryKeys } from '@/api/query-keys'
import type {
  CreateEmailCampaignPayload,
  EmailCampaignLogParams,
  EmailCampaignParams,
} from '@/types/email-campaign'

export function useEmailCampaigns(params?: EmailCampaignParams) {
  return useQuery({
    queryKey: queryKeys.emailCampaigns.list(params),
    queryFn: () => emailCampaignsApi.getAll(params),
    placeholderData: keepPreviousData,
  })
}

export function useEmailCampaign(campaignId: string | null) {
  return useQuery({
    queryKey: queryKeys.emailCampaigns.detail(campaignId ?? ''),
    queryFn: () => emailCampaignsApi.getOne(campaignId as string),
    enabled: Boolean(campaignId),
  })
}

export function useEmailCampaignLogs(campaignId: string | null, params?: EmailCampaignLogParams) {
  return useQuery({
    queryKey: queryKeys.emailCampaigns.logs(campaignId ?? '', params),
    queryFn: () => emailCampaignsApi.getLogs(campaignId as string, params),
    enabled: Boolean(campaignId),
    placeholderData: keepPreviousData,
  })
}

export function useCreateEmailCampaign() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateEmailCampaignPayload) => emailCampaignsApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.emailCampaigns.root() })
    },
  })
}

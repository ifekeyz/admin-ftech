import { useMutation, useQuery, useQueryClient, keepPreviousData } from '@tanstack/react-query'
import { kycApi, type KycListParams, type ReviewKycBody } from '@/api/endpoints/kyc'
import { queryKeys } from '@/api/query-keys'

export function useKycDocuments(params: KycListParams) {
  return useQuery({
    queryKey: queryKeys.kyc.list(params),
    queryFn: () => kycApi.getAll(params),
    placeholderData: keepPreviousData,
  })
}

export function useKycDocument(documentId: string | null) {
  return useQuery({
    queryKey: queryKeys.kyc.detail(documentId ?? ''),
    queryFn: () => kycApi.getOne(documentId as string),
    enabled: Boolean(documentId),
  })
}

export function useReviewKyc() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      documentId,
      body,
    }: {
      documentId: string
      body: ReviewKycBody
    }) => kycApi.review(documentId, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.kyc.root() })
    },
  })
}

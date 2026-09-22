import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { featureFlagsApi } from '@/api/endpoints/feature-flags'
import { queryKeys } from '@/api/query-keys'
import type { UpdateFeatureFlagPayload } from '@/types/feature-flag'

export function useFeatureFlags() {
  return useQuery({
    queryKey: queryKeys.featureFlags.list(),
    queryFn: () => featureFlagsApi.getAll(),
  })
}

export function useUpdateFeatureFlag() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string
      payload: UpdateFeatureFlagPayload
    }) => featureFlagsApi.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.featureFlags.root() })
    },
  })
}

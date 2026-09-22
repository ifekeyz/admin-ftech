import { delay } from '@/api/mocks/delay'
import {
  listFeatureFlagsMock,
  updateFeatureFlagMock,
} from '@/api/mocks/feature-flags.mock'
import type {
  FeatureFlag,
  UpdateFeatureFlagPayload,
} from '@/types/feature-flag'

export const featureFlagsApi = {
  // TODO(api): swap to client.get<never, FeatureFlag[]>('/settings/feature-flags')
  getAll: async (): Promise<FeatureFlag[]> => {
    await delay()
    return listFeatureFlagsMock()
  },

  // TODO(api): swap to client.patch<never, FeatureFlag>(`/settings/feature-flags/${id}`, payload)
  update: async (
    id: string,
    payload: UpdateFeatureFlagPayload,
  ): Promise<FeatureFlag> => {
    await delay()
    return updateFeatureFlagMock(id, payload)
  },
}

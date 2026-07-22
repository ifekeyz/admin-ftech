import client from '@/api/client'
import type { Paginated } from '@/types/api'
import type { FraudLogItem, FraudLogParams } from '@/types/fraud'

export const fraudApi = {
  getLogs: (params?: FraudLogParams) =>
    client.get<never, Paginated<FraudLogItem>>('/fraud/logs', { params }),
}

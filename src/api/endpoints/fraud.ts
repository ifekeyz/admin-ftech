import client from '@/api/client'
import type { Paginated } from '@/types/api'
import type {
  FraudLogItem,
  FraudLogParams,
  FraudReport,
  FraudReportParams,
} from '@/types/fraud'

interface FraudReportResponse {
  filters: FraudReport['filters']
  overall: FraudReport['overall']
  byFeature: FraudReport['byFeature']
  topUsersByCount: FraudReport['topUsersByCount']
  topUsersByVolume: FraudReport['topUsersByVolume']
}

export const fraudApi = {
  getLogs: (params?: FraudLogParams) =>
    client.get<never, Paginated<FraudLogItem>>('/fraud/logs', { params }),

  getReport: (params?: FraudReportParams) =>
    client.get<never, FraudReportResponse>('/fraud/report', { params }),
}

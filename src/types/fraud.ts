export interface FraudLogUser {
  email: string
  fullName: string
  phoneNumber: string
}

export interface FraudLogItem {
  _id: string
  userId: string
  user?: FraudLogUser
  feature: string
  amount: number
  currency: string
  reference: string
  createdAt: string
}

export interface FraudLogParams {
  page?: number
  limit?: number
  period?: string
  startDate?: string
  endDate?: string
}

export interface FraudReportParams {
  period?: string
  startDate?: string
  endDate?: string
}

export interface FraudReportFeature {
  feature: string
  count: number
  totalNGNAmount: number
  uniqueUserCount: number
}

export interface FraudReportUserCount {
  userId: string
  count: number
}

export interface FraudReportUserVolume {
  userId: string
  count: number
  totalAmount: number
}

export interface FraudReport {
  filters: {
    period: string
    startDate?: string
    endDate?: string
  }
  overall: {
    totalCount: number
    totalNGNAmount: number
    uniqueUserCount: number
  }
  byFeature: FraudReportFeature[]
  topUsersByCount: FraudReportUserCount[]
  topUsersByVolume: FraudReportUserVolume[]
}

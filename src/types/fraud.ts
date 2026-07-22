export interface FraudLogItem {
  _id: string
  userId: string
  userName?: string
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

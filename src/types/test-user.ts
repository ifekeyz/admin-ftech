export interface TestUser {
  _id: string
  userId: string
  fullName: string
  email: string
  isActive?: boolean
  createdAt: string
  updatedAt: string
}

export interface TesterLookupResult {
  userId: string
  fullName: string
  email: string
}

export interface CreateTestUserPayload {
  userId: string
  email: string
  fullName: string
}

export interface UpdateTestUserPayload {
  isActive: boolean
}

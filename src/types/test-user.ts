export interface TestUser {
  id: string
  email: string
  fullName: string
  addedBy: string
  createdAt: string
}

export interface CreateTestUserPayload {
  email: string
  fullName: string
}

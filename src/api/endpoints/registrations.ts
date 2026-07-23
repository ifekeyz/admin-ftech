import client from '@/api/client'
import type { Paginated, PaginationParams } from '@/types/api'
import type {
  BusinessRegistration,
  CacRegistration,
  CompanyRegistration,
} from '@/types/registrations'

export const registrationsApi = {
  getCacList: (params?: PaginationParams) =>
    client.get<never, Paginated<CacRegistration>>('/cac/registrations', {
      params,
    }),

  getCacOne: (id: string) =>
    client.get<never, CacRegistration>(`/cac/registrations/${id}`),

  getBusinessList: (params?: PaginationParams) =>
    client.get<never, Paginated<BusinessRegistration>>(
      '/cac/business-registrations',
      { params },
    ),

  getBusinessOne: (id: string) =>
    client.get<never, BusinessRegistration>(
      `/cac/business-registrations/${id}`,
    ),

  getCompanyList: (params?: PaginationParams) =>
    client.get<never, Paginated<CompanyRegistration>>(
      '/cac/company-registrations',
      { params },
    ),

  getCompanyOne: (id: string) =>
    client.get<never, CompanyRegistration>(`/cac/company-registrations/${id}`),
}

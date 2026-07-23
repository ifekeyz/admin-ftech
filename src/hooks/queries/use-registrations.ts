import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { registrationsApi } from '@/api/endpoints/registrations'
import { queryKeys } from '@/api/query-keys'
import type { PaginationParams } from '@/types/api'

export function useCacRegistrations(params: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.registrations.cacList(params),
    queryFn: () => registrationsApi.getCacList(params),
    placeholderData: keepPreviousData,
  })
}

export function useCacRegistration(id: string | null) {
  return useQuery({
    queryKey: queryKeys.registrations.cacDetail(id ?? ''),
    queryFn: () => registrationsApi.getCacOne(id as string),
    enabled: Boolean(id),
  })
}

export function useBusinessRegistrations(params: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.registrations.businessList(params),
    queryFn: () => registrationsApi.getBusinessList(params),
    placeholderData: keepPreviousData,
  })
}

export function useBusinessRegistration(id: string | null) {
  return useQuery({
    queryKey: queryKeys.registrations.businessDetail(id ?? ''),
    queryFn: () => registrationsApi.getBusinessOne(id as string),
    enabled: Boolean(id),
  })
}

export function useCompanyRegistrations(params: PaginationParams) {
  return useQuery({
    queryKey: queryKeys.registrations.companyList(params),
    queryFn: () => registrationsApi.getCompanyList(params),
    placeholderData: keepPreviousData,
  })
}

export function useCompanyRegistration(id: string | null) {
  return useQuery({
    queryKey: queryKeys.registrations.companyDetail(id ?? ''),
    queryFn: () => registrationsApi.getCompanyOne(id as string),
    enabled: Boolean(id),
  })
}

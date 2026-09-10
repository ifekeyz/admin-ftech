import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import { usePageHeader, useSoftposCustomers } from '@/hooks'
import {
  EmptyState,
  ErrorState,
  LoadingState,
  Pagination,
  ResponsiveTable,
} from '@/components/common'
import { SOFTPOS_MERCHANT_COLUMNS } from '@/components/softpos'
import { cn } from '@/lib/utils'
import type { SoftposCustomer } from '@/types/softpos'

const PAGE_SIZE = 20

export default function SoftposMerchantsPage() {
  usePageHeader('SoftPOS', 'Customers with SoftPOS sales activity')
  const navigate = useNavigate()
  const [page, setPage] = useState(1)

  const customersQuery = useSoftposCustomers({ page, limit: PAGE_SIZE })
  const merchants = useMemo<SoftposCustomer[]>(
    () => customersQuery.data?.items ?? [],
    [customersQuery.data],
  )
  const total = customersQuery.data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + merchants.length

  return (
    <>
      <Helmet>
        <title>SoftPOS Merchants · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <section className='flex flex-1 flex-col gap-6 rounded-[16px] bg-card p-5 sm:p-6'>
          <div>
            <h2 className='text-lg font-bold text-foreground'>Merchants</h2>
            <p className='mt-1 text-sm text-muted-foreground'>
              Customers with SoftPOS sales activity, ranked by volume.
            </p>
          </div>

          {customersQuery.isError ? (
            <ErrorState
              error={customersQuery.error}
              onRetry={() => customersQuery.refetch()}
            />
          ) : customersQuery.isLoading ? (
            <LoadingState label='Loading merchants…' />
          ) : merchants.length === 0 ? (
            <EmptyState
              title='No SoftPOS merchants'
              description='No customers have recorded SoftPOS sales yet.'
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <ResponsiveTable
                columns={SOFTPOS_MERCHANT_COLUMNS}
                rows={merchants}
                getRowKey={(row) => row._id}
                minWidth={720}
                onRowClick={(row) => navigate(`/users?user=${row.userId}`)}
                className={cn(
                  'transition-opacity',
                  customersQuery.isFetching && 'pointer-events-none opacity-50',
                )}
              />
              <div className='mt-auto pt-6'>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${total}`}
                  onPageChange={setPage}
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  )
}

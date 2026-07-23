import { useMemo, useState } from 'react'
import {
  DetailDrawer,
  DetailSection,
  InfoCard,
  DocumentList,
  DocumentViewerDialog,
  ErrorState,
  LoadingState,
  type ViewableDocument,
} from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { useBusinessRegistration } from '@/hooks'
import { RegistrationStatusPill } from './registration-status-pill'
import { mapBusinessRegistrationToDetail } from './registrations.mappers'

interface BusinessDetailDrawerProps {
  id: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function BusinessDetailDrawer({
  id,
  open,
  onOpenChange,
}: BusinessDetailDrawerProps) {
  const [document, setDocument] = useState<ViewableDocument | null>(null)
  const query = useBusinessRegistration(id)
  const registration = useMemo(
    () => (query.data ? mapBusinessRegistrationToDetail(query.data) : null),
    [query.data],
  )

  return (
    <>
      <DetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={
          registration
            ? `${registration.businessName} Registration`
            : 'Registration details'
        }
      >
        {query.isError ? (
          <div className='p-6 sm:py-8'>
            <ErrorState error={query.error} onRetry={() => query.refetch()} />
          </div>
        ) : query.isLoading || !registration ? (
          <div className='p-6 sm:py-8'>
            <LoadingState label='Loading registration…' />
          </div>
        ) : (
          <div className='flex h-full flex-col'>
            <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
              <header className='flex items-center justify-between gap-4'>
                <div className='flex items-center gap-4'>
                  <span className='grid size-11 shrink-0 place-items-center rounded-full bg-brand-500 text-base font-bold text-black'>
                    {registration.initials}
                  </span>
                  <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                    {registration.businessName}
                  </h2>
                </div>
                <button
                  type='button'
                  onClick={() => onOpenChange(false)}
                  aria-label='Close'
                  className='grid shrink-0 place-items-center rounded-full text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
                >
                  <span className='size-7'>
                    <CloseIcon />
                  </span>
                </button>
              </header>

              <div className='mt-7 flex flex-col gap-7'>
                <DetailSection title='Status'>
                  <InfoCard
                    rows={[
                      {
                        label: 'Status:',
                        value: (
                          <RegistrationStatusPill
                            status={registration.status}
                          />
                        ),
                      },
                      {
                        label: 'Reference:',
                        value: registration.referenceNumber,
                      },
                      { label: 'Amount Paid:', value: registration.amountPaid },
                      { label: 'Submitted:', value: registration.createdAt },
                    ]}
                  />
                </DetailSection>

                <DetailSection title='Business Information'>
                  <InfoCard rows={registration.businessInfo} />
                </DetailSection>

                <DetailSection title='Owner Information'>
                  <InfoCard rows={registration.ownerInfo} />
                </DetailSection>

                <DetailSection title='Documents'>
                  <DocumentList
                    documents={registration.documents}
                    onView={setDocument}
                  />
                </DetailSection>
              </div>
            </div>
          </div>
        )}
      </DetailDrawer>

      <DocumentViewerDialog
        document={document}
        onOpenChange={(value) => !value && setDocument(null)}
      />
    </>
  )
}

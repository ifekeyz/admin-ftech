import { useState } from 'react'
import {
  DetailDrawer,
  DetailSection,
  InfoCard,
  ActionSuccessDialog,
  NoteDialog,
} from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { useReviewKyc } from '@/hooks/queries/use-kyc'
import { getApiMessage } from '@/lib/api-error'
import { type KycDetail, type KycDocument } from './kyc.data'
import { type RejectKycValues } from './kyc.schemas'
import { KycStatusText } from './kyc-status-text'
import { RequiredDocuments } from './required-documents'
import { DocumentViewerDialog } from './document-viewer-dialog'
import { RejectKycDialog } from './reject-kyc-dialog'

interface KycDetailDrawerProps {
  kyc: KycDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

type ActiveModal = 'approve' | 'reject' | 'escalate' | null

interface SuccessState {
  title: string
  description: string
}

export function KycDetailDrawer({
  kyc,
  open,
  onOpenChange,
}: KycDetailDrawerProps) {
  const [modal, setModal] = useState<ActiveModal>(null)
  const [document, setDocument] = useState<KycDocument | null>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const reviewMutation = useReviewKyc()

  const handleApprove = () => {
    if (!kyc) return
    setActionError(null)
    reviewMutation.mutate(
      { documentId: kyc.id, body: { action: 'approve' } },
      {
        onSuccess: () => {
          setModal(null)
          setSuccess({
            title: 'KYC Approved',
            description: 'This verification request has been approved.',
          })
        },
        onError: (err) => {
          setActionError(getApiMessage(err))
        },
      }
    )
  }

  const handleReject = (values: RejectKycValues) => {
    if (!kyc) return
    setActionError(null)
    reviewMutation.mutate(
      {
        documentId: kyc.id,
        body: {
          action: 'reject',
          reasonNotVerified: values.note
            ? `${values.reasonCode}: ${values.note}`
            : values.reasonCode,
        },
      },
      {
        onSuccess: () => {
          setModal(null)
          setSuccess({
            title: 'KYC Rejected',
            description: 'This verification request has been rejected.',
          })
        },
        onError: (err) => {
          setActionError(getApiMessage(err))
        },
      }
    )
  }

  const handleEscalate = (note: string) => {
    console.log('[kyc-action]', 'escalate', kyc?.id, note)
    setModal(null)
    setSuccess({
      title: 'Case Escalated',
      description: 'This case has been escalated for further review.',
    })
  }

  return (
    <>
      <DetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={kyc ? `${kyc.name} KYC` : 'KYC details'}
      >
        {kyc && (
          <div className='flex h-full flex-col'>
            <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
              <header className='flex items-center justify-between gap-4'>
                <div className='flex items-center gap-4'>
                  <span className='grid size-11 shrink-0 place-items-center rounded-full bg-brand-500 text-base font-bold text-black'>
                    {kyc.initials}
                  </span>
                  <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                    {kyc.name}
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
                <DetailSection title='Personal Information'>
                  <InfoCard
                    rows={[
                      { label: 'Date of Birth:', value: kyc.dob ?? '—' },
                      { label: 'Phone:', value: kyc.phone ?? '—' },
                    ]}
                  />
                </DetailSection>

                <DetailSection title='KYC Status'>
                  <InfoCard
                    rows={[
                      {
                        label: 'Status:',
                        value: <KycStatusText status={kyc.status} />,
                      },
                      { label: 'KYC Tier:', value: kyc.tier },
                      { label: 'Document Type:', value: kyc.documentType },
                      { label: 'Submitted:', value: kyc.submittedDate },
                      ...(kyc.reasonNotVerified
                        ? [
                            {
                              label: 'Rejection Reason:',
                              value: kyc.reasonNotVerified,
                            },
                          ]
                        : []),
                    ]}
                  />
                </DetailSection>

                <DetailSection title='Required Document'>
                  <RequiredDocuments
                    documents={kyc.documents}
                    onView={setDocument}
                  />
                </DetailSection>
              </div>
            </div>

            {kyc.status !== 'Approved' && kyc.status !== 'Rejected' && (
              <footer className='flex flex-col gap-4 border-t border-[#F1F1F1] p-6'>
                <div className='grid grid-cols-2 gap-4'>
                  <button
                    type='button'
                    onClick={() => setModal('reject')}
                    disabled={reviewMutation.isPending}
                    className='rounded-full border border-destructive bg-card py-3.5 text-sm font-semibold text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40 disabled:opacity-50'
                  >
                    Reject KYC
                  </button>
                  <button
                    type='button'
                    onClick={() => setModal('approve')}
                    disabled={reviewMutation.isPending}
                    className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-50'
                  >
                    Approve KYC
                  </button>
                </div>
                {kyc.status !== 'Escalated' && (
                  <button
                    type='button'
                    onClick={() => setModal('escalate')}
                    className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
                  >
                    Escalate Case
                  </button>
                )}
              </footer>
            )}
          </div>
        )}
      </DetailDrawer>

      <DocumentViewerDialog
        document={document}
        onOpenChange={(value) => !value && setDocument(null)}
      />

      <NoteDialog
        open={modal === 'approve'}
        onOpenChange={(value) => {
          if (!value) {
            setModal(null)
            setActionError(null)
          }
        }}
        title='Approve KYC'
        label='Note:'
        confirmLabel='Approve'
        optional
        isPending={reviewMutation.isPending}
        error={modal === 'approve' ? actionError : null}
        onSubmit={handleApprove}
      />

      <RejectKycDialog
        open={modal === 'reject'}
        onOpenChange={(value) => {
          if (!value) {
            setModal(null)
            setActionError(null)
          }
        }}
        isPending={reviewMutation.isPending}
        error={modal === 'reject' ? actionError : null}
        onSubmit={handleReject}
      />

      <NoteDialog
        open={modal === 'escalate'}
        onOpenChange={(value) => {
          if (!value) {
            setModal(null)
            setActionError(null)
          }
        }}
        title='Escalate Case'
        label='Note (Required):'
        confirmLabel='Escalate'
        isPending={reviewMutation.isPending}
        error={modal === 'escalate' ? actionError : null}
        onSubmit={handleEscalate}
      />

      <ActionSuccessDialog
        open={success !== null}
        onOpenChange={(value) => !value && setSuccess(null)}
        title={success?.title ?? ''}
        description={success?.description ?? ''}
      />
    </>
  )
}

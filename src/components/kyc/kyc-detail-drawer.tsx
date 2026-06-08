import { useState } from 'react'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import {
  DetailSection,
  InfoCard,
  ActionSuccessDialog,
  NoteDialog,
} from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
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

  const handleApprove = (note: string) => {
    console.log('[kyc-action]', 'approve', kyc?.id, note)
    setModal(null)
    setSuccess({
      title: 'KYC Approved',
      description: 'This verification request has been approved.',
    })
  }

  const handleReject = (values: RejectKycValues) => {
    console.log('[kyc-action]', 'reject', kyc?.id, values)
    setModal(null)
    setSuccess({
      title: 'KYC Rejected',
      description: 'This verification request has been rejected.',
    })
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
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side='right'
          showCloseButton={false}
          className='w-full gap-0 p-0 sm:max-w-[483px]!'
        >
          <SheetTitle className='sr-only'>
            {kyc ? `${kyc.name} KYC` : 'KYC details'}
          </SheetTitle>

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
                        { label: 'Date of Birth:', value: kyc.dob },
                        { label: 'Phone:', value: kyc.phone },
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
                        { label: 'Tier:', value: kyc.tier },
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

              <footer className='flex flex-col gap-4 border-t border-[#F1F1F1] p-6'>
                <div className='grid grid-cols-2 gap-4'>
                  <button
                    type='button'
                    onClick={() => setModal('reject')}
                    className='rounded-full border border-destructive bg-card py-3.5 text-sm font-semibold text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
                  >
                    Reject KYC
                  </button>
                  <button
                    type='button'
                    onClick={() => setModal('approve')}
                    className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                  >
                    Approve KYC
                  </button>
                </div>
                <button
                  type='button'
                  onClick={() => setModal('escalate')}
                  className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Escalate Case
                </button>
              </footer>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <DocumentViewerDialog
        document={document}
        onOpenChange={(value) => !value && setDocument(null)}
      />

      <NoteDialog
        open={modal === 'approve'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Approve KYC'
        label='Note (Required):'
        confirmLabel='Approve'
        onSubmit={handleApprove}
      />

      <RejectKycDialog
        open={modal === 'reject'}
        onOpenChange={(value) => !value && setModal(null)}
        onSubmit={handleReject}
      />

      <NoteDialog
        open={modal === 'escalate'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Escalate Case'
        label='Note (Required):'
        confirmLabel='Escalate'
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

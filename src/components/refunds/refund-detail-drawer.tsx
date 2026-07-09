import { useState } from 'react'
import {
  DetailDrawer,
  DetailSection,
  InfoCard,
  ActionSuccessDialog,
  ConfirmActionDialog,
  NoteDialog,
} from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { Refund, RefundStatus } from '@/types/refund'
import { REFUND_TYPE_LABELS } from './refund-labels.data'
import { RefundStatusBadge } from './refund-status-badge'
import { RefundEligibilityList } from './refund-eligibility-list'
import type { RefundActionSuccessState } from './refunds.schemas'

interface RefundDetailDrawerProps {
  refund: Refund | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function RefundDetailDrawer({
  refund,
  open,
  onOpenChange,
}: RefundDetailDrawerProps) {
  const [status, setStatus] = useState<RefundStatus>(
    refund?.status ?? 'pending-review',
  )
  const [audit, setAudit] = useState(refund?.audit ?? [])
  const [trackedId, setTrackedId] = useState(refund?.id)
  const [modal, setModal] = useState<'approve' | 'reject' | null>(null)
  const [success, setSuccess] = useState<RefundActionSuccessState | null>(null)

  if (refund && refund.id !== trackedId) {
    setTrackedId(refund.id)
    setStatus(refund.status)
    setAudit(refund.audit)
  }

  const handleApprove = () => {
    setModal(null)
    setStatus('approved')
    setAudit((prev) => [
      ...prev,
      { id: `audit-${prev.length + 1}`, text: 'Approved by current admin' },
    ])
    setSuccess({
      title: 'Refund Approved',
      description: 'This refund has been approved and will be disbursed.',
    })
  }

  const handleReject = (reason: string) => {
    setModal(null)
    setStatus('rejected')
    setAudit((prev) => [
      ...prev,
      { id: `audit-${prev.length + 1}`, text: `Rejected: ${reason}` },
    ])
    setSuccess({
      title: 'Refund Rejected',
      description: 'This refund request has been rejected.',
    })
  }

  const canReview = status === 'pending-review'

  return (
    <>
      <DetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={refund ? `Refund ${refund.id}` : 'Refund details'}
      >
        {refund && (
          <div className='flex h-full flex-col'>
            <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
              <header className='flex items-start justify-between gap-4'>
                <div>
                  <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                    {refund.id}
                  </h2>
                  <div className='mt-1 flex flex-wrap items-center gap-2'>
                    <span className='text-sm text-muted-foreground'>
                      {REFUND_TYPE_LABELS[refund.type]} ·{' '}
                      {refund.originalTxnRef}
                    </span>
                    <RefundStatusBadge status={status} />
                    {refund.clawback && (
                      <span className='inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-700'>
                        Claw-back Exception
                      </span>
                    )}
                  </div>
                  <p className='mt-2 text-xs text-muted-foreground'>
                    Requested: {refund.requestedAt}
                  </p>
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
                <DetailSection title='Refund Details'>
                  <InfoCard
                    rows={[
                      { label: 'User/Business:', value: refund.userName },
                      { label: 'Amount:', value: refund.amount },
                      { label: 'Currency:', value: refund.currency },
                      { label: 'Reason:', value: refund.reason },
                      {
                        label: 'Idempotency key:',
                        value: refund.idempotencyKey,
                      },
                    ]}
                  />
                </DetailSection>

                <DetailSection title='Eligibility'>
                  <RefundEligibilityList eligibility={refund.eligibility} />
                </DetailSection>

                <DetailSection title='Audit Trail'>
                  <div className='flex flex-col gap-2'>
                    {audit.map((entry) => (
                      <p
                        key={entry.id}
                        className='rounded-[8px] bg-[#F6F6F6] px-4 py-3 text-sm text-foreground'
                      >
                        {entry.text}
                      </p>
                    ))}
                  </div>
                </DetailSection>
              </div>
            </div>

            {canReview && (
              <footer className='grid grid-cols-2 gap-4 border-t border-[#F1F1F1] p-6'>
                <button
                  type='button'
                  onClick={() => setModal('reject')}
                  className='rounded-full border border-destructive bg-card py-3.5 text-sm font-semibold text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
                >
                  Reject
                </button>
                <button
                  type='button'
                  onClick={() => setModal('approve')}
                  className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Approve
                </button>
              </footer>
            )}
          </div>
        )}
      </DetailDrawer>

      <ConfirmActionDialog
        open={modal === 'approve'}
        onOpenChange={(v) => !v && setModal(null)}
        title='Approve Refund'
        description='This refund will be approved and queued for disbursement.'
        confirmLabel='Yes, Approve'
        onConfirm={handleApprove}
      />

      <NoteDialog
        open={modal === 'reject'}
        onOpenChange={(v) => !v && setModal(null)}
        title='Reject Refund'
        label='Reason for rejection:'
        confirmLabel='Reject'
        destructive
        onSubmit={handleReject}
      />

      <ActionSuccessDialog
        open={success !== null}
        onOpenChange={(v) => !v && setSuccess(null)}
        title={success?.title ?? ''}
        description={success?.description ?? ''}
      />
    </>
  )
}

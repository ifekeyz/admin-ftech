import { useState } from 'react'
import {
  DetailDrawer,
  DetailSection,
  InfoCard,
  NoteDialog,
  ActionSuccessDialog,
} from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { WithdrawalRequestDetail } from '@/types/savings'
import { WithdrawalRequestTypeBadge } from './withdrawal-request-type-badge'
import { WithdrawalRequestStatusBadge } from './withdrawal-request-status-badge'

interface WithdrawalRequestDrawerProps {
  request: WithdrawalRequestDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function WithdrawalRequestDrawer({
  request,
  open,
  onOpenChange,
}: WithdrawalRequestDrawerProps) {
  const [approveOpen, setApproveOpen] = useState(false)
  const [rejectOpen, setRejectOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [lastDecision, setLastDecision] = useState<'approve' | 'reject'>(
    'approve',
  )

  const handleApprove = (note: string) => {
    console.log('[wr-approve]', request?.requestId, note || undefined)
    setApproveOpen(false)
    setLastDecision('approve')
    setSuccessOpen(true)
  }

  const handleReject = (reason: string) => {
    console.log('[wr-reject]', request?.requestId, reason)
    setRejectOpen(false)
    setLastDecision('reject')
    setSuccessOpen(true)
  }

  const handleSuccessClose = () => {
    setSuccessOpen(false)
    onOpenChange(false)
  }

  return (
    <>
      <DetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={request ? `Request ${request.requestId}` : 'Request details'}
      >
        {request && (
          <div className='flex h-full flex-col'>
            <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
              <header className='flex items-start justify-between gap-4'>
                <div>
                  <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                    {request.requestId}
                  </h2>
                  <div className='mt-1 flex items-center gap-2'>
                    <WithdrawalRequestTypeBadge type={request.type} />
                    <span className='text-muted-foreground'>·</span>
                    <WithdrawalRequestStatusBadge status={request.status} />
                  </div>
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
                <DetailSection title='Request Summary'>
                  <InfoCard
                    rows={[
                      { label: 'Customer:', value: request.customerName },
                      { label: 'Plan Ref:', value: request.planRef },
                      { label: 'Product:', value: request.product },
                      {
                        label: 'Amount Requested:',
                        value: request.amountRequested,
                      },
                      ...(request.type !== 'dispute'
                        ? [
                            {
                              label: 'Penalty / Forfeiture:',
                              value: request.penalty ?? '—',
                            },
                            { label: 'Net Payout:', value: request.netPayout },
                          ]
                        : [
                            {
                              label: 'Settlement:',
                              value: 'Under compliance review',
                            },
                          ]),
                      { label: 'Requested At:', value: request.requestedAt },
                      { label: 'Processing Deadline:', value: request.sla },
                      {
                        label: 'KYC Tier:',
                        value: `Tier ${request.customerTier}`,
                      },
                    ]}
                  />
                </DetailSection>

                {request.type !== 'dispute' && request.penaltyBreakdown && (
                  <DetailSection title='Penalty Breakdown'>
                    <p className='rounded-[8px] bg-[#F6F6F6] p-4 text-sm text-foreground'>
                      {request.penaltyBreakdown}
                    </p>
                  </DetailSection>
                )}

                <DetailSection title='Plan Context'>
                  <InfoCard
                    rows={[
                      { label: 'Start Date:', value: request.planStartDate },
                      {
                        label: 'Maturity Date:',
                        value: request.planMaturityDate,
                      },
                      { label: 'Principal:', value: request.planPrincipal },
                      {
                        label: 'Accrued Interest:',
                        value: request.planAccruedInterest,
                      },
                    ]}
                  />
                </DetailSection>
              </div>
            </div>

            {request.type === 'dispute' ? (
              <footer className='border-t border-[#F1F1F1] p-6'>
                <div className='rounded-[10px] bg-amber-50 p-4 text-sm text-amber-800'>
                  This request has been escalated to compliance. No action is
                  required from ops.
                </div>
              </footer>
            ) : (
              <footer className='border-t border-[#F1F1F1] p-6'>
                <div className='grid grid-cols-2 gap-3'>
                  <button
                    type='button'
                    onClick={() => setRejectOpen(true)}
                    className='rounded-full border border-destructive bg-card py-3.5 text-sm font-semibold text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
                  >
                    Reject
                  </button>
                  <button
                    type='button'
                    onClick={() => setApproveOpen(true)}
                    className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                  >
                    Approve
                  </button>
                </div>
              </footer>
            )}
          </div>
        )}
      </DetailDrawer>

      <NoteDialog
        open={approveOpen}
        onOpenChange={setApproveOpen}
        title='Confirm Approval'
        label='Approval note (optional)'
        confirmLabel='Approve'
        optional
        onSubmit={handleApprove}
      />

      <NoteDialog
        open={rejectOpen}
        onOpenChange={setRejectOpen}
        title='Confirm Rejection'
        label='Reason for rejection'
        confirmLabel='Reject'
        destructive
        onSubmit={handleReject}
      />

      <ActionSuccessDialog
        open={successOpen}
        onOpenChange={handleSuccessClose}
        title={
          lastDecision === 'approve' ? 'Request Approved' : 'Request Rejected'
        }
        description={
          lastDecision === 'approve'
            ? 'The withdrawal request has been approved and will be processed.'
            : 'The withdrawal request has been rejected. The customer will be notified.'
        }
      />
    </>
  )
}

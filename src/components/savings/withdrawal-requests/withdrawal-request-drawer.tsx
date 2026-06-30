import { useState } from 'react'
import { DetailDrawer, DetailSection, InfoCard } from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { WithdrawalRequestDetail } from '@/types/savings'
import { WithdrawalRequestTypeBadge } from './withdrawal-request-type-badge'
import { WithdrawalRequestStatusBadge } from './withdrawal-request-status-badge'

interface WithdrawalRequestDrawerProps {
  request: WithdrawalRequestDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

type Decision = 'approve' | 'reject' | null

export function WithdrawalRequestDrawer({
  request,
  open,
  onOpenChange,
}: WithdrawalRequestDrawerProps) {
  const [decision, setDecision] = useState<Decision>(null)
  const [rejectReason, setRejectReason] = useState('')
  const [decided, setDecided] = useState(false)

  const handleDecision = () => {
    console.log('[wr-action]', decision, request?.requestId, rejectReason || undefined)
    setDecision(null)
    setRejectReason('')
    setDecided(true)
  }

  const handleClose = (open: boolean) => {
    if (!open) {
      setDecision(null)
      setRejectReason('')
      setDecided(false)
    }
    onOpenChange(open)
  }

  return (
    <DetailDrawer
      open={open}
      onOpenChange={handleClose}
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
                onClick={() => handleClose(false)}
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
                    { label: 'Amount Requested:', value: request.amountRequested },
                    { label: 'Penalty / Forfeiture:', value: request.penalty ?? '—' },
                    { label: 'Net Payout:', value: request.netPayout },
                    { label: 'Requested At:', value: request.requestedAt },
                    { label: 'SLA:', value: request.sla },
                    { label: 'Maker:', value: request.maker ?? '—' },
                    { label: 'KYC Tier:', value: `Tier ${request.customerTier}` },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Penalty Breakdown'>
                <p className='rounded-[8px] bg-[#F6F6F6] p-4 text-sm text-foreground'>
                  {request.penaltyBreakdown}
                </p>
              </DetailSection>

              <DetailSection title='Plan Context'>
                <InfoCard
                  rows={[
                    { label: 'Start Date:', value: request.planStartDate },
                    { label: 'Maturity Date:', value: request.planMaturityDate },
                    { label: 'Principal:', value: request.planPrincipal },
                    { label: 'Accrued Interest:', value: request.planAccruedInterest },
                  ]}
                />
              </DetailSection>

              {decision === 'reject' && !decided && (
                <DetailSection title='Rejection Reason'>
                  <textarea
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder='Enter a mandatory reason for rejection…'
                    rows={4}
                    className='w-full rounded-[8px] border border-[#D2D2D2] bg-card px-4 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20 resize-none'
                  />
                </DetailSection>
              )}

              {decided && (
                <div className='rounded-[10px] bg-brand-50 p-4 text-sm font-medium text-brand-700'>
                  Decision recorded. This request has been processed.
                </div>
              )}
            </div>
          </div>

          {!decided && (
            <footer className='flex flex-col gap-3 border-t border-[#F1F1F1] p-6'>
              {decision === null ? (
                <div className='grid grid-cols-2 gap-3'>
                  <button
                    type='button'
                    onClick={() => setDecision('reject')}
                    className='rounded-full border border-destructive bg-card py-3.5 text-sm font-semibold text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
                  >
                    Reject
                  </button>
                  <button
                    type='button'
                    onClick={() => setDecision('approve')}
                    className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                  >
                    Approve
                  </button>
                </div>
              ) : (
                <div className='flex flex-col gap-3'>
                  <p className='text-sm text-muted-foreground text-center'>
                    {decision === 'approve'
                      ? 'Confirm approval as checker. This action is immutably audit-logged.'
                      : 'Confirm rejection with reason above.'}
                  </p>
                  <div className='grid grid-cols-2 gap-3'>
                    <button
                      type='button'
                      onClick={() => setDecision(null)}
                      className='rounded-full border border-[#D2D2D2] bg-card py-3.5 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
                    >
                      Cancel
                    </button>
                    <button
                      type='button'
                      onClick={handleDecision}
                      disabled={decision === 'reject' && !rejectReason.trim()}
                      className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40 disabled:opacity-40 disabled:cursor-not-allowed'
                    >
                      Confirm {decision === 'approve' ? 'Approval' : 'Rejection'}
                    </button>
                  </div>
                </div>
              )}
            </footer>
          )}
        </div>
      )}
    </DetailDrawer>
  )
}

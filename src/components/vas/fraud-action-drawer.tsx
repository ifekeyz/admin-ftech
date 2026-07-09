import { useState } from 'react'
import {
  DetailDrawer,
  DetailSection,
  InfoCard,
  ActionSuccessDialog,
  ConfirmActionDialog,
  NoteDialog,
} from '@/components/common'
import { AssignCaseDialog } from '@/components/compliance'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { FraudActionType, VasTransaction } from '@/types/vas'
import { VAS_SERVICE_LABELS } from './vas-labels.data'
import { VasStatusBadge } from './vas-status-badge'
import { VasFlagBadge } from './vas-flag-badge'
import {
  DESTRUCTIVE_FRAUD_ACTIONS,
  FRAUD_ACTIONS,
  FRAUD_ACTION_LABELS,
  REASON_MODAL_COPY,
} from './vas-actions.data'
import type { FraudActionSuccessState } from './vas.schemas'

interface FraudActionDrawerProps {
  txn: VasTransaction | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function FraudActionDrawer({
  txn,
  open,
  onOpenChange,
}: FraudActionDrawerProps) {
  const [modal, setModal] = useState<FraudActionType | null>(null)
  const [success, setSuccess] = useState<FraudActionSuccessState | null>(null)

  const finishAction = (action: FraudActionType, applied: boolean) => {
    setModal(null)
    setSuccess({
      title: applied ? 'Action Applied' : 'Submitted for Approval',
      description: applied
        ? `${FRAUD_ACTION_LABELS[action]} has been applied to this transaction.`
        : 'This request has been sent to a second approver and will take effect once approved.',
    })
  }

  const handleReasonSubmit = (note: string) => {
    if (!modal) return
    console.log('[fraud-action]', modal, txn?.id, note)
    finishAction(modal, modal === 'dismiss')
  }

  const handleConfirm = (action: FraudActionType) => {
    console.log('[fraud-action]', action, txn?.id)
    finishAction(action, true)
  }

  const handleEscalate = (officer: string) => {
    console.log('[fraud-action]', 'escalate', txn?.id, officer)
    finishAction('escalate', true)
  }

  const reasonModal = modal && REASON_MODAL_COPY[modal]

  return (
    <>
      <DetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={txn ? `VAS Transaction ${txn.id}` : 'Transaction details'}
      >
        {txn && (
          <div className='h-full overflow-y-auto p-6 sm:py-8'>
            <header className='flex items-start justify-between gap-4'>
              <div>
                <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                  {txn.id}
                </h2>
                <div className='mt-1 flex flex-wrap items-center gap-2'>
                  <span className='text-sm text-muted-foreground'>
                    {VAS_SERVICE_LABELS[txn.service]} · {txn.biller}
                  </span>
                  <VasStatusBadge status={txn.status} />
                  <VasFlagBadge flag={txn.flag} />
                </div>
                <p className='mt-2 text-xs text-muted-foreground'>
                  {txn.timestamp}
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
              <DetailSection title='Transaction'>
                <InfoCard
                  rows={[
                    { label: 'User:', value: txn.userName },
                    { label: 'Beneficiary:', value: txn.beneficiary },
                    { label: 'Amount:', value: txn.amount },
                    {
                      label: 'Velocity:',
                      value: `${txn.velocity.count} in ${txn.velocity.windowSeconds}s`,
                    },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Fraud Actions'>
                <div className='grid grid-cols-2 gap-2.5'>
                  {FRAUD_ACTIONS.map((action) => {
                    const destructive = DESTRUCTIVE_FRAUD_ACTIONS.has(action)
                    return (
                      <button
                        key={action}
                        type='button'
                        onClick={() => setModal(action)}
                        className={`w-full rounded-[10px] px-3 py-3 text-center text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-500/40 ${
                          destructive
                            ? 'bg-destructive/10 text-destructive hover:bg-destructive/15'
                            : 'border border-[#D2D2D2] bg-card text-foreground hover:bg-muted'
                        }`}
                      >
                        {FRAUD_ACTION_LABELS[action]}
                      </button>
                    )
                  })}
                </div>
              </DetailSection>
            </div>
          </div>
        )}
      </DetailDrawer>

      <NoteDialog
        open={!!reasonModal}
        onOpenChange={(v) => !v && setModal(null)}
        title={reasonModal?.title ?? ''}
        label={reasonModal?.label ?? 'Reason:'}
        confirmLabel={reasonModal?.confirmLabel ?? 'Confirm'}
        destructive={modal === 'block-card' || modal === 'suspend-vas'}
        onSubmit={handleReasonSubmit}
      />

      <ConfirmActionDialog
        open={modal === 'hold'}
        onOpenChange={(v) => !v && setModal(null)}
        title='Hold Transaction'
        description='This transaction will be placed on hold pending review.'
        confirmLabel='Yes, Hold'
        onConfirm={() => handleConfirm('hold')}
      />

      <AssignCaseDialog
        open={modal === 'escalate'}
        onOpenChange={(v) => !v && setModal(null)}
        onAssign={handleEscalate}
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

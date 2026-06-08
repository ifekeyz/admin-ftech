import { useState } from 'react'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import {
  DetailSection,
  InfoCard,
  ActionSuccessDialog,
  NoteDialog,
} from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { type LoanDetail } from './loans.data'
import { RepaymentSchedule } from './repayment-schedule'

interface LoanDetailDrawerProps {
  loan: LoanDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

type ActiveModal = 'approve' | 'decline' | null

interface SuccessState {
  title: string
  description: string
}

export function LoanDetailDrawer({
  loan,
  open,
  onOpenChange,
}: LoanDetailDrawerProps) {
  const [modal, setModal] = useState<ActiveModal>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)

  const handleApprove = (note: string) => {
    console.log('[loan-action]', 'approve', loan?.id, note)
    setModal(null)
    setSuccess({
      title: 'Loan Approved',
      description: 'This loan application has been approved.',
    })
  }

  const handleDecline = (reason: string) => {
    console.log('[loan-action]', 'decline', loan?.id, reason)
    setModal(null)
    setSuccess({
      title: 'Loan Declined',
      description: 'This loan application has been declined.',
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
            {loan ? `${loan.user} loan` : 'Loan details'}
          </SheetTitle>

          {loan && (
            <div className='flex h-full flex-col'>
              <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
                <header className='flex items-start justify-between gap-4'>
                  <div>
                    <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                      Loan — {loan.user}
                    </h2>
                    <p className='mt-1 text-sm text-muted-foreground'>
                      Loan ID: {loan.loanId}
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
                  <DetailSection title='Loan Information'>
                    <InfoCard
                      rows={[
                        { label: 'Amount:', value: loan.amount },
                        { label: 'Tenor:', value: loan.tenor },
                        { label: 'Interest Rate:', value: loan.interestRate },
                      ]}
                    />
                  </DetailSection>

                  <DetailSection title='Credit Assessment'>
                    <InfoCard
                      rows={[
                        { label: 'Credit Score:', value: loan.creditScore },
                        {
                          label: 'Repayment History:',
                          value: loan.repaymentHistory,
                        },
                      ]}
                    />
                  </DetailSection>

                  <DetailSection title='Repayment Schedule'>
                    <RepaymentSchedule repayments={loan.repayments} />
                  </DetailSection>
                </div>
              </div>

              <footer className='grid grid-cols-2 gap-4 border-t border-[#F1F1F1] p-6'>
                <button
                  type='button'
                  onClick={() => setModal('decline')}
                  className='rounded-full border border-destructive bg-card py-3.5 text-sm font-semibold text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
                >
                  Decline Loan
                </button>
                <button
                  type='button'
                  onClick={() => setModal('approve')}
                  className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Approve Loan
                </button>
              </footer>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <NoteDialog
        open={modal === 'approve'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Approve Loan'
        label='Decision Note (Required):'
        confirmLabel='Approve'
        onSubmit={handleApprove}
      />

      <NoteDialog
        open={modal === 'decline'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Decline Loan'
        label='Reason:'
        confirmLabel='Decline'
        destructive
        onSubmit={handleDecline}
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

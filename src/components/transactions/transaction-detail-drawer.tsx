import {
  DetailDrawer,
  DetailSection,
  InfoCard,
  ActionSuccessDialog,
  NoteDialog,
  LoadingState,
  ErrorState,
} from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { DASH } from '@/lib/utils'
import { useState } from 'react'
import { type TransactionDetail } from './transactions.data'
import { RetryTransactionDialog } from './retry-transaction-dialog'
import { TxnStatusText } from './txn-status-text'

interface TransactionDetailDrawerProps {
  transaction: TransactionDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
  isLoading?: boolean
  isError?: boolean
  error?: unknown
  onRetry?: () => void
}

type ActiveModal = 'flag' | 'reverse' | 'retry' | null

interface SuccessState {
  title: string
  description: string
}

export function TransactionDetailDrawer({
  transaction,
  open,
  onOpenChange,
  isLoading = false,
  isError = false,
  error,
  onRetry,
}: TransactionDetailDrawerProps) {
  const [modal, setModal] = useState<ActiveModal>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)

  const handleFlag = (reason: string) => {
    console.log('[txn-action]', 'flag', transaction?.id, reason)
    setModal(null)
    setSuccess({
      title: 'Transaction Flagged',
      description: 'This transaction has been flagged for review.',
    })
  }

  const handleReverse = (reason: string) => {
    console.log('[txn-action]', 'reverse', transaction?.id, reason)
    setModal(null)
    setSuccess({
      title: 'Transaction Reversed',
      description: 'A reversal has been initiated for this transaction.',
    })
  }

  return (
    <>
      <DetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={
          transaction
            ? `Transaction ${transaction.reference}`
            : 'Transaction details'
        }
      >
        {isError ? (
          <div className='p-6 sm:py-8'>
            <ErrorState error={error} onRetry={onRetry} />
          </div>
        ) : isLoading || !transaction ? (
          <div className='p-6 sm:py-8'>
            <LoadingState label='Loading transaction…' />
          </div>
        ) : (
          <div className='flex h-full flex-col'>
            <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
              <header className='flex items-start justify-between gap-4'>
                <div className='min-w-0'>
                  <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                    Transaction Details
                  </h2>
                  <p className='mt-1 text-sm break-all text-muted-foreground'>
                    Reference: {transaction.reference}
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
                <DetailSection title='Transaction Information'>
                  <InfoCard
                    rows={[
                      {
                        label: 'Transaction ID:',
                        value: transaction.transactionCode,
                      },
                      { label: 'User:', value: transaction.user },
                      { label: 'Email:', value: transaction.userEmail },
                      { label: 'Phone:', value: transaction.userPhone },
                      { label: 'Account type:', value: transaction.accountType },
                      { label: 'KYC tier:', value: transaction.kyc },
                      { label: 'Amount:', value: transaction.amount },
                      { label: 'Channel:', value: transaction.channel },
                      {
                        label: 'Status:',
                        value: <TxnStatusText status={transaction.status} />,
                      },
                      { label: 'Timestamp:', value: transaction.timestamp },
                    ]}
                  />
                </DetailSection>

                <DetailSection title='Description'>
                  <p className='rounded-[8px] bg-[#F6F6F6] p-4 text-sm text-foreground'>
                    {transaction.description}
                  </p>
                </DetailSection>

                {transaction.narration !== transaction.description && (
                  <DetailSection title='Narration'>
                    <p className='rounded-[8px] bg-[#F6F6F6] p-4 text-sm text-foreground'>
                      {transaction.narration}
                    </p>
                  </DetailSection>
                )}

                {transaction.disputeNote !== DASH && (
                  <DetailSection title='Dispute Note'>
                    <p className='rounded-[8px] bg-destructive/5 p-4 text-sm text-destructive'>
                      {transaction.disputeNote}
                    </p>
                  </DetailSection>
                )}
              </div>
            </div>

            <footer className='flex flex-col gap-4 border-t border-[#F1F1F1] p-6'>
              <div className='grid grid-cols-2 gap-4'>
                <button
                  type='button'
                  onClick={() => setModal('flag')}
                  className='rounded-full border border-destructive bg-card py-3.5 text-sm font-semibold text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
                >
                  Flag Transaction
                </button>
                <button
                  type='button'
                  onClick={() => setModal('retry')}
                  className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Retry Transaction
                </button>
              </div>
              <button
                type='button'
                onClick={() => setModal('reverse')}
                className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
              >
                Reverse Transaction
              </button>
            </footer>
          </div>
        )}
      </DetailDrawer>

      <NoteDialog
        open={modal === 'flag'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Flag Transaction'
        label='Reason:'
        confirmLabel='Flag'
        onSubmit={handleFlag}
      />

      <NoteDialog
        open={modal === 'reverse'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Reverse Transaction'
        label='Reason:'
        confirmLabel='Reverse'
        onSubmit={handleReverse}
      />

      <RetryTransactionDialog
        open={modal === 'retry'}
        onOpenChange={(value) => !value && setModal(null)}
        onConfirm={() => console.log('[txn-action]', 'retry', transaction?.id)}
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

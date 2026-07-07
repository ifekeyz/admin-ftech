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
import { useNavigate } from 'react-router-dom'
import type {
  CardAction,
  CardChannel,
  CardDetail,
  CardStatus,
  CardLimits,
} from '@/types/card'
import { CardStatusBadge } from './card-status-badge'
import { CardActionsGrid } from './card-actions-grid'
import { REASON_MODAL_COPY } from './card-actions.data'
import { CARD_CHANNEL_LABELS } from './card-labels.data'
import { AdjustLimitsDialog } from './adjust-limits-dialog'
import { FreezeChannelsDialog } from './freeze-channels-dialog'
import { CardActivityLog } from './card-activity-log'
import { getCardActivity } from './cards.data'
import type { AdjustLimitsValues, CardActionSuccessState } from './card.schemas'

interface CardDetailDrawerProps {
  card: CardDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CardDetailDrawer({
  card,
  open,
  onOpenChange,
}: CardDetailDrawerProps) {
  const navigate = useNavigate()
  const [status, setStatus] = useState<CardStatus>(card?.status ?? 'active')
  const [limits, setLimits] = useState<CardLimits | undefined>(card?.limits)
  const [trackedId, setTrackedId] = useState(card?.id)
  const [modal, setModal] = useState<CardAction | null>(null)
  const [success, setSuccess] = useState<CardActionSuccessState | null>(null)

  if (card && card.id !== trackedId) {
    setTrackedId(card.id)
    setStatus(card.status)
    setLimits(card.limits)
  }

  const finishAction = (action: CardAction, applied: boolean) => {
    setModal(null)
    const label = action.replace(/-/g, ' ')
    setSuccess({
      title: applied ? 'Action Applied' : 'Submitted for Approval',
      description: applied
        ? `${label[0].toUpperCase()}${label.slice(1)} has been applied to this card.`
        : `This request has been sent to a second approver and will take effect once approved.`,
    })
  }

  const handleReasonSubmit = (note: string) => {
    if (!modal) return
    console.log('[card-action]', modal, card?.id, note)
    if (modal === 'freeze') setStatus('frozen')
    finishAction(modal, modal === 'freeze')
  }

  const handleConfirm = (action: CardAction) => {
    console.log('[card-action]', action, card?.id)
    if (action === 'unfreeze') setStatus('active')
    if (action === 'reset-pin') {
      /* no state change, PIN reset is server-side only */
    }
    finishAction(action, action !== 'unblock')
  }

  const handleAdjustLimits = (values: AdjustLimitsValues) => {
    console.log('[card-action]', 'adjust-limits', card?.id, values)
    setModal(null)
    finishAction('adjust-limits', false)
  }

  const handleFreezeChannels = (channels: CardLimits['channels']) => {
    console.log('[card-action]', 'freeze-channels', card?.id, channels)
    setLimits((prev) => (prev ? { ...prev, channels } : prev))
    finishAction('freeze-channels', true)
  }

  const handleAction = (action: CardAction) => {
    setModal(action)
  }

  const activity = card ? getCardActivity(card.id) : []
  const reasonModal = modal && REASON_MODAL_COPY[modal]

  return (
    <>
      <DetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={card ? `Card ${card.maskedPan}` : 'Card details'}
      >
        {card && (
          <div className='h-full overflow-y-auto p-6 sm:py-8'>
            <header className='flex items-start justify-between gap-4'>
              <div>
                <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                  {card.maskedPan}
                </h2>
                <div className='mt-1 flex flex-wrap items-center gap-2'>
                  <span className='text-sm text-muted-foreground'>
                    {card.scheme} ·{' '}
                    {card.currency === 'naira' ? 'Naira' : 'Dollar'} ·{' '}
                    {card.form === 'virtual' ? 'Virtual' : 'Physical'}
                  </span>
                  <CardStatusBadge status={status} />
                </div>
                <p className='mt-2 text-xs text-muted-foreground'>
                  Recent activity: {card.lastActivity}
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
              <DetailSection title='Cardholder'>
                <InfoCard
                  rows={[
                    {
                      label: 'Name:',
                      value: (
                        <button
                          type='button'
                          onClick={() =>
                            navigate(
                              card.owner.type === 'business'
                                ? `/savings/customers/${card.owner.id}`
                                : `/users?user=${card.owner.id}`,
                            )
                          }
                          className='font-medium text-navy-700 underline-offset-2 outline-none hover:underline focus-visible:underline'
                        >
                          {card.owner.name}
                        </button>
                      ),
                    },
                    {
                      label: 'Owner type:',
                      value:
                        card.owner.type === 'business'
                          ? 'Business'
                          : 'Individual',
                    },
                    { label: 'KYC tier:', value: card.owner.kycTier },
                    { label: 'Phone:', value: card.owner.phone },
                    { label: 'Email:', value: card.owner.email },
                    { label: 'Linked wallet:', value: card.linkedWallet },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Limits'>
                <InfoCard
                  rows={[
                    {
                      label: 'Per-transaction:',
                      value: limits?.perTransaction ?? '—',
                    },
                    { label: 'Daily:', value: limits?.daily ?? '—' },
                    { label: 'Monthly:', value: limits?.monthly ?? '—' },
                    {
                      label: 'Channels enabled:',
                      value: limits
                        ? Object.entries(limits.channels)
                            .filter(([, on]) => on)
                            .map(
                              ([ch]) => CARD_CHANNEL_LABELS[ch as CardChannel],
                            )
                            .join(', ') || 'None'
                        : '—',
                    },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Issuance & Tokenization'>
                <InfoCard
                  rows={[
                    { label: 'Issued:', value: card.issuedAt },
                    { label: 'Expiry:', value: card.expiry },
                    {
                      label: 'Tokenized:',
                      value: card.tokenized
                        ? card.tokenizationChannels.join(', ')
                        : 'Not tokenized',
                    },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Card Activity Log'>
                <CardActivityLog events={activity} />
              </DetailSection>

              <DetailSection title='Actions'>
                <CardActionsGrid status={status} onAction={handleAction} />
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
        destructive={modal === 'block' || modal === 'terminate'}
        onSubmit={handleReasonSubmit}
      />

      <ConfirmActionDialog
        open={modal === 'unfreeze'}
        onOpenChange={(v) => !v && setModal(null)}
        title='Unfreeze Card'
        description='This card will regain the ability to authorize transactions immediately.'
        confirmLabel='Yes, Unfreeze'
        onConfirm={() => handleConfirm('unfreeze')}
      />

      <ConfirmActionDialog
        open={modal === 'unblock'}
        onOpenChange={(v) => !v && setModal(null)}
        title='Unblock Card'
        description='This will submit a request to a second approver to lift the block on this card.'
        confirmLabel='Submit for Approval'
        onConfirm={() => handleConfirm('unblock')}
      />

      <ConfirmActionDialog
        open={modal === 'reset-pin'}
        onOpenChange={(v) => !v && setModal(null)}
        title='Reset PIN'
        description='A secure PIN reset will be triggered via the card processor. The cardholder will be notified.'
        confirmLabel='Trigger Reset'
        onConfirm={() => handleConfirm('reset-pin')}
      />

      <AdjustLimitsDialog
        open={modal === 'adjust-limits'}
        onOpenChange={(v) => !v && setModal(null)}
        limits={limits}
        currencySymbol={card?.currency === 'dollar' ? '$' : '₦'}
        onSubmit={handleAdjustLimits}
      />

      <FreezeChannelsDialog
        open={modal === 'freeze-channels'}
        onOpenChange={(v) => !v && setModal(null)}
        channels={limits?.channels}
        onSubmit={handleFreezeChannels}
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

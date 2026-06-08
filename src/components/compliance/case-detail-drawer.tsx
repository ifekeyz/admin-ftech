import { useState } from 'react'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import {
  DetailSection,
  InfoCard,
  ActionSuccessDialog,
  NoteDialog,
} from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { type CaseDetail } from './compliance.data'
import { AssignCaseDialog } from './assign-case-dialog'
import { CaseActivityDialog } from './case-activity-dialog'
import { ViewNoteDialog } from './view-note-dialog'

interface CaseDetailDrawerProps {
  caseItem: CaseDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

type ActiveModal =
  | 'escalate'
  | 'assign'
  | 'add-note'
  | 'resolve'
  | 'activity'
  | 'view-note'
  | null

interface SuccessState {
  title: string
  description: string
}

export function CaseDetailDrawer({
  caseItem,
  open,
  onOpenChange,
}: CaseDetailDrawerProps) {
  const [modal, setModal] = useState<ActiveModal>(null)
  const [note, setNote] = useState<string | null>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)

  const handleEscalate = (reason: string) => {
    console.log('[case-action]', 'escalate', caseItem?.id, reason)
    setModal(null)
    setSuccess({
      title: 'Case Escalated',
      description: 'This case has been escalated for further review.',
    })
  }

  const handleAssign = (officer: string) => {
    console.log('[case-action]', 'assign', caseItem?.id, officer)
    setModal(null)
    setSuccess({
      title: 'Case Assigned',
      description: `This case has been assigned to ${officer}.`,
    })
  }

  const handleAddNote = (value: string) => {
    console.log('[case-action]', 'add-note', caseItem?.id, value)
    setNote(value)
    setModal(null)
    setSuccess({
      title: 'Note Added',
      description: 'Your investigation note has been saved.',
    })
  }

  const handleResolve = (resolution: string) => {
    console.log('[case-action]', 'resolve', caseItem?.id, resolution)
    setModal(null)
    setSuccess({
      title: 'Case Resolved',
      description: 'This case has been marked as resolved.',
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
            {caseItem ? `Compliance case ${caseItem.caseId}` : 'Case details'}
          </SheetTitle>

          {caseItem && (
            <div className='flex h-full flex-col'>
              <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
                <header className='flex items-start justify-between gap-4'>
                  <div>
                    <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                      Compliance Case — {caseItem.caseId}
                    </h2>
                    <p className='mt-1 text-sm text-muted-foreground'>
                      Transaction Ref: {caseItem.ref}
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
                        { label: 'Amount:', value: caseItem.transaction.amount },
                        { label: 'Fees:', value: caseItem.transaction.fees },
                        { label: 'VAT:', value: caseItem.transaction.vat },
                        {
                          label: 'Net Amount:',
                          value: caseItem.transaction.netAmount,
                        },
                        {
                          label: 'Channel:',
                          value: caseItem.transaction.channel,
                        },
                        {
                          label: 'Status:',
                          value: caseItem.transaction.status,
                          valueClassName: 'text-[#2F9E44]',
                        },
                        {
                          label: 'Timestamp:',
                          value: caseItem.transaction.timestamp,
                        },
                      ]}
                    />
                  </DetailSection>

                  <DetailSection title='Provider Response:'>
                    <p className='rounded-[8px] bg-[#F6F6F6] p-4 text-sm text-foreground'>
                      {caseItem.providerResponse}
                    </p>
                  </DetailSection>

                  <button
                    type='button'
                    onClick={() => setModal('activity')}
                    className='self-end text-sm font-semibold text-foreground underline-offset-2 outline-none hover:underline focus-visible:underline'
                  >
                    View Activity
                  </button>
                </div>
              </div>

              <footer className='grid grid-cols-2 gap-4 border-t border-[#F1F1F1] p-6'>
                <button
                  type='button'
                  onClick={() => setModal('escalate')}
                  className='rounded-full border border-destructive bg-card py-3.5 text-sm font-semibold text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
                >
                  Escalate
                </button>
                <button
                  type='button'
                  onClick={() => setModal('assign')}
                  className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Assign Case
                </button>
                <button
                  type='button'
                  onClick={() => setModal(note ? 'view-note' : 'add-note')}
                  className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  {note ? 'View Note' : 'Add Note'}
                </button>
                <button
                  type='button'
                  onClick={() => setModal('resolve')}
                  className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Resolve Case
                </button>
              </footer>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <NoteDialog
        open={modal === 'escalate'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Escalate Case'
        label='Reason:'
        confirmLabel='Escalate'
        onSubmit={handleEscalate}
      />

      <NoteDialog
        open={modal === 'add-note'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Add Note'
        label='Add Investigation Note'
        confirmLabel='Save Note'
        onSubmit={handleAddNote}
      />

      <NoteDialog
        open={modal === 'resolve'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Resolve Case'
        label='Resolution Note (Required):'
        confirmLabel='Resolve'
        onSubmit={handleResolve}
      />

      <AssignCaseDialog
        open={modal === 'assign'}
        onOpenChange={(value) => !value && setModal(null)}
        onAssign={handleAssign}
      />

      <CaseActivityDialog
        open={modal === 'activity'}
        onOpenChange={(value) => !value && setModal(null)}
        activity={caseItem?.activity ?? []}
      />

      <ViewNoteDialog
        open={modal === 'view-note'}
        onOpenChange={(value) => !value && setModal(null)}
        note={note ?? ''}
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

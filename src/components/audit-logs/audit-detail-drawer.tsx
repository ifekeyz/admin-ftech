import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { DetailSection, InfoCard } from '@/components/common'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { type AuditDetail } from './audit-logs.data'

interface AuditDetailDrawerProps {
  audit: AuditDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AuditDetailDrawer({
  audit,
  open,
  onOpenChange,
}: AuditDetailDrawerProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side='right'
        showCloseButton={false}
        className='w-full gap-0 p-0 sm:max-w-[483px]!'
      >
        <SheetTitle className='sr-only'>
          {audit ? `Audit detail: ${audit.action}` : 'Audit detail'}
        </SheetTitle>

        {audit && (
          <div className='flex h-full flex-col overflow-y-auto p-6 sm:py-8'>
            <header className='flex items-start justify-between gap-4'>
              <div>
                <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                  Audit Detail
                </h2>
                <p className='mt-1 text-sm text-muted-foreground'>
                  Action: {audit.action}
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
              <DetailSection title='Action Info'>
                <InfoCard
                  rows={[
                    { label: 'User:', value: audit.user },
                    { label: 'Timestamp:', value: audit.timestamp },
                    { label: 'Module:', value: audit.module },
                    { label: 'Action:', value: audit.actionLabel },
                  ]}
                />
              </DetailSection>

              <DetailSection title='Before State'>
                <InfoCard rows={[{ label: 'Status:', value: audit.beforeStatus }]} />
              </DetailSection>

              <DetailSection title='After State'>
                <InfoCard rows={[{ label: 'Status:', value: audit.afterStatus }]} />
              </DetailSection>

              <DetailSection title='Additional Info'>
                <p className='rounded-[8px] bg-[#F6F6F6] p-4 text-sm text-foreground'>
                  {audit.additionalInfo}
                </p>
              </DetailSection>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

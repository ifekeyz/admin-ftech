import CloseIcon from '@/assets/svgs/CloseIcon'
import { formatFullDate } from '@/lib/utils'
import { DetailDrawer, DetailSection, InfoCard } from '@/components/common'
import type { SentNotification } from '@/types/customer-notification'

interface NotificationDetailDrawerProps {
  notification: SentNotification | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function NotificationDetailDrawer({
  notification,
  open,
  onOpenChange,
}: NotificationDetailDrawerProps) {
  return (
    <DetailDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={notification ? notification.title : 'Notification details'}
    >
      <div className='flex h-full flex-col'>
        <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
          <header className='flex items-start justify-between gap-4'>
            <div className='min-w-0'>
              <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                {notification?.title}
              </h2>
              <p className='mt-1 text-sm text-muted-foreground'>
                {notification && formatFullDate(notification.sentAt)}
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

          {notification && (
            <div className='mt-6 flex flex-col gap-6'>
              <DetailSection title='Message'>
                <p className='rounded-[12px] bg-[#F6F6F6] p-4 text-sm text-foreground'>
                  {notification.body}
                </p>
              </DetailSection>

              <DetailSection title='Summary'>
                <InfoCard
                  rows={[
                    {
                      label: 'Audience',
                      value:
                        notification.audience === 'all'
                          ? 'All Customers'
                          : 'Selected Customers',
                    },
                    {
                      label: 'Recipients',
                      value: notification.recipientCount.toLocaleString(),
                    },
                    {
                      label: 'Sent',
                      value: formatFullDate(notification.sentAt),
                    },
                  ]}
                />
              </DetailSection>

              {notification.audience === 'selected' && (
                <DetailSection title='Sent to'>
                  {notification.recipients &&
                  notification.recipients.length > 0 ? (
                    <ul className='flex flex-col divide-y divide-[#F1F1F1] rounded-[12px] border border-[#F1F1F1]'>
                      {notification.recipients.map((r) => (
                        <li
                          key={r.id}
                          className='truncate px-4 py-3 text-sm text-foreground'
                        >
                          {r.name}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className='text-sm text-muted-foreground'>
                      No recipient details available.
                    </p>
                  )}
                </DetailSection>
              )}
            </div>
          )}
        </div>
      </div>
    </DetailDrawer>
  )
}

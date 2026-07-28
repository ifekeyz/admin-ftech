import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import {
  usePageHeader,
  useUsers,
  useSentNotifications,
  useSendNotification,
} from '@/hooks'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  ConfirmActionDialog,
  ActionSuccessDialog,
} from '@/components/common'
import {
  NewNotificationDialog,
  SentNotificationsTable,
  NotificationDetailDrawer,
  type SendNotificationValues,
} from '@/components/notifications'
import NotificationsIcon from '@/assets/svgs/NotificationsIcon'
import type {
  NotificationRecipient,
  SentNotification,
} from '@/types/customer-notification'

interface PendingSend {
  values: SendNotificationValues
  recipients: NotificationRecipient[]
}

export default function NotificationsPage() {
  usePageHeader(
    'Notifications',
    'Send updates to customers and review what has been sent',
  )

  const [composeOpen, setComposeOpen] = useState(false)
  const [pending, setPending] = useState<PendingSend | null>(null)
  const [sentSummary, setSentSummary] = useState<string | null>(null)
  const [selected, setSelected] = useState<SentNotification | null>(null)

  const totalCustomers = useUsers({ page: 1, limit: 1 }).data?.total ?? 0
  const history = useSentNotifications()
  const sendNotification = useSendNotification()

  const handleCompose = (
    values: SendNotificationValues,
    recipients: NotificationRecipient[],
  ) => {
    setComposeOpen(false)
    setPending({ values, recipients })
  }

  const handleConfirm = () => {
    if (!pending) return
    const { values, recipients } = pending
    sendNotification.mutate(
      {
        title: values.title,
        body: values.body,
        audience: values.audience,
        recipients,
        totalCustomers,
      },
      {
        onSuccess: (sent) => {
          setPending(null)
          setSentSummary(
            `"${sent.title}" was sent to ${sent.recipientCount.toLocaleString()} customer${
              sent.recipientCount === 1 ? '' : 's'
            }.`,
          )
        },
      },
    )
  }

  return (
    <>
      <Helmet>
        <title>Notifications · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <div className='flex justify-end'>
          <button
            type='button'
            onClick={() => setComposeOpen(true)}
            className='shrink-0 rounded-full bg-navy-700 px-8 py-4 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
          >
            New Notification
          </button>
        </div>

        <div className='flex flex-1 flex-col gap-4 rounded-[16px] bg-card p-5 sm:p-6'>
          <h2 className='text-lg font-bold text-foreground'>Sent History</h2>

          {history.isError ? (
            <ErrorState
              error={history.error}
              onRetry={() => history.refetch()}
            />
          ) : history.isLoading || !history.data ? (
            <LoadingState label='Loading sent notifications…' />
          ) : history.data.length === 0 ? (
            <EmptyState
              icon={<NotificationsIcon />}
              title='No notifications sent yet'
              description='Notifications you send to customers will show up here.'
            />
          ) : (
            <div className='flex flex-1 flex-col'>
              <SentNotificationsTable
                rows={history.data}
                onRowClick={setSelected}
              />
            </div>
          )}
        </div>
      </div>

      <NewNotificationDialog
        open={composeOpen}
        onOpenChange={setComposeOpen}
        onSubmit={handleCompose}
      />

      <ConfirmActionDialog
        open={pending !== null}
        onOpenChange={(open) => !open && setPending(null)}
        title='Send this notification?'
        description={
          pending
            ? pending.values.audience === 'all'
              ? `This will be sent to all ${totalCustomers.toLocaleString()} customers.`
              : `This will be sent to ${pending.recipients.length} selected customer${
                  pending.recipients.length === 1 ? '' : 's'
                }.`
            : ''
        }
        confirmLabel='Send'
        isPending={sendNotification.isPending}
        onConfirm={handleConfirm}
      />

      <ActionSuccessDialog
        open={sentSummary !== null}
        onOpenChange={(open) => !open && setSentSummary(null)}
        title='Notification sent'
        description={sentSummary ?? ''}
      />

      <NotificationDetailDrawer
        notification={selected}
        open={selected !== null}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </>
  )
}

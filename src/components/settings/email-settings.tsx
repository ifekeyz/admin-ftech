import { useMemo, useState } from 'react'
import {
  useAdminNotifications,
  useCreateAdminNotification,
  useUpdateAdminNotification,
  useDeleteAdminNotification,
} from '@/hooks'
import {
  Pagination,
  LoadingState,
  ErrorState,
  EmptyState,
  ResponsiveTable,
  InlineError,
  ActionSuccessDialog,
  ConfirmActionDialog,
} from '@/components/common'
import type { AdminNotification } from '@/types/admin-notification'
import { EmailRecipientDialog } from './email-recipient-dialog'
import { getEmailSettingsColumns } from './email-settings-table.columns'
import type { EmailRecipientValues } from './settings.schemas'

const PAGE_SIZE = 20

export function EmailSettings() {
  const [page, setPage] = useState(1)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<AdminNotification | null>(null)
  const [deleting, setDeleting] = useState<AdminNotification | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [actionError, setActionError] = useState<unknown>(null)

  const { data, isLoading, isFetching, isError, error, refetch } =
    useAdminNotifications({ page, limit: PAGE_SIZE })

  const createRecipient = useCreateAdminNotification()
  const updateRecipient = useUpdateAdminNotification()
  const deleteRecipient = useDeleteAdminNotification()

  const recipients = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + recipients.length

  const handleAdd = () => {
    setEditing(null)
    setDialogOpen(true)
  }

  const handleEdit = (recipient: AdminNotification) => {
    setEditing(recipient)
    setDialogOpen(true)
  }

  const handleSubmit = async (values: EmailRecipientValues) => {
    setActionError(null)
    try {
      if (editing) {
        await updateRecipient.mutateAsync({ id: editing._id, payload: values })
        setSuccess('The recipient has been updated.')
      } else {
        await createRecipient.mutateAsync(values)
        setSuccess('The recipient has been added.')
      }
      setDialogOpen(false)
    } catch (err) {
      setActionError(err)
    }
  }

  const handleToggleActive = async (
    recipient: AdminNotification,
    isActive: boolean
  ) => {
    setActionError(null)
    try {
      await updateRecipient.mutateAsync({
        id: recipient._id,
        payload: { isActive },
      })
    } catch (err) {
      setActionError(err)
    }
  }

  const handleDelete = async () => {
    if (!deleting) return
    setActionError(null)
    try {
      await deleteRecipient.mutateAsync(deleting._id)
      setDeleting(null)
      setSuccess('The recipient has been removed.')
    } catch (err) {
      setActionError(err)
    }
  }

  const columns = getEmailSettingsColumns({
    onToggleActive: handleToggleActive,
    togglingId: updateRecipient.isPending
      ? (updateRecipient.variables?.id ?? null)
      : null,
  })

  return (
    <div className='flex flex-1 flex-col gap-6'>
      <div className='flex items-center justify-between gap-4'>
        <div>
          <h2 className='text-xl font-bold text-foreground'>
            Email Settings
          </h2>
          <p className='mt-1 text-sm text-muted-foreground'>
            Choose which email addresses get notified for specific system
            activities.
          </p>
        </div>
        <button
          type='button'
          onClick={handleAdd}
          className='shrink-0 rounded-full bg-navy-700 px-6 py-3 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
        >
          Add Recipient
        </button>
      </div>

      <InlineError error={actionError} />

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading ? (
        <LoadingState label='Loading recipients…' />
      ) : recipients.length === 0 ? (
        <EmptyState
          title='No email recipients yet.'
          description='Add a recipient to start routing activity notifications to their inbox.'
        />
      ) : (
        <div className='flex flex-1 flex-col'>
          <ResponsiveTable
            columns={columns}
            rows={recipients}
            getRowKey={(r) => r._id}
            minWidth={760}
            className={isFetching ? 'pointer-events-none opacity-50' : ''}
            renderActions={(recipient) => (
              <div className='flex items-center gap-4'>
                <button
                  type='button'
                  onClick={() => handleEdit(recipient)}
                  className='font-medium text-navy-700 outline-none transition-colors hover:text-navy-600 focus-visible:underline'
                >
                  Edit
                </button>
                <button
                  type='button'
                  onClick={() => setDeleting(recipient)}
                  className='font-medium text-destructive outline-none transition-colors hover:text-destructive/80 focus-visible:underline'
                >
                  Delete
                </button>
              </div>
            )}
          />
          <div className='mt-auto pt-6'>
            <Pagination
              page={page}
              totalPages={totalPages}
              rangeLabel={`Showing ${rangeStart}–${rangeEnd} of ${total}`}
              onPageChange={setPage}
            />
          </div>
        </div>
      )}

      <EmailRecipientDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        recipient={editing}
        onSubmit={handleSubmit}
        isSubmitting={createRecipient.isPending || updateRecipient.isPending}
      />

      <ConfirmActionDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title='Remove Recipient'
        description={`Are you sure you want to remove ${deleting?.fullName ?? 'this recipient'}? They will stop receiving activity emails.`}
        confirmLabel='Remove'
        destructive
        isPending={deleteRecipient.isPending}
        onConfirm={handleDelete}
      />

      <ActionSuccessDialog
        open={success !== null}
        onOpenChange={(open) => !open && setSuccess(null)}
        title='Success'
        description={success ?? ''}
      />
    </div>
  )
}

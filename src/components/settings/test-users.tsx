import { useMemo, useState } from 'react'
import {
  useCreateTestUser,
  useDeleteTestUser,
  useLookupTester,
  useTestUsers,
  useUpdateTestUser,
} from '@/hooks'
import {
  ActionSuccessDialog,
  ConfirmActionDialog,
  EmptyState,
  ErrorState,
  InlineError,
  LoadingState,
  Pagination,
  ResponsiveTable,
} from '@/components/common'
import type { TestUser } from '@/types/test-user'
import { TestUserDialog } from './test-user-dialog'
import { getTestUsersColumns } from './test-users-table.columns'
import type { TestUserValues } from './settings.schemas'

const PAGE_SIZE = 20

export function TestUsers() {
  const [page, setPage] = useState(1)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [dialogError, setDialogError] = useState<unknown>(null)
  const [deleting, setDeleting] = useState<TestUser | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [actionError, setActionError] = useState<unknown>(null)

  const { data, isLoading, isFetching, isError, error, refetch } = useTestUsers(
    { page, limit: PAGE_SIZE },
  )

  const lookupTester = useLookupTester()
  const createTestUser = useCreateTestUser()
  const updateTestUser = useUpdateTestUser()
  const deleteTestUser = useDeleteTestUser()

  const users = useMemo(() => data?.items ?? [], [data])
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const rangeStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const rangeEnd = (page - 1) * PAGE_SIZE + users.length

  const handleSubmit = async (values: TestUserValues) => {
    setDialogError(null)
    try {
      const match = await lookupTester.mutateAsync(values.email)
      await createTestUser.mutateAsync({
        userId: match.userId,
        email: match.email,
        fullName: match.fullName,
      })
      setDialogOpen(false)
      setSuccess(`${match.fullName} has been added as a test user.`)
    } catch (err) {
      setDialogError(err)
    }
  }

  const handleToggleActive = async (user: TestUser, isActive: boolean) => {
    setActionError(null)
    try {
      await updateTestUser.mutateAsync({ id: user._id, payload: { isActive } })
    } catch (err) {
      setActionError(err)
    }
  }

  const handleDelete = async () => {
    if (!deleting) return
    setActionError(null)
    try {
      await deleteTestUser.mutateAsync(deleting._id)
      setDeleting(null)
      setSuccess('The test user has been removed.')
    } catch (err) {
      setActionError(err)
    }
  }

  const columns = getTestUsersColumns({
    onToggleActive: handleToggleActive,
    togglingId: updateTestUser.isPending
      ? (updateTestUser.variables?.id ?? null)
      : null,
  })

  return (
    <div className='flex flex-1 flex-col gap-6'>
      <div className='flex items-center justify-between gap-4'>
        <div>
          <h2 className='text-xl font-bold text-foreground'>
            Test User Accounts
          </h2>
          <p className='mt-1 text-sm text-muted-foreground'>
            Accounts listed here get early access to features not yet released
            to the public.
          </p>
        </div>
        <button
          type='button'
          onClick={() => setDialogOpen(true)}
          className='shrink-0 rounded-full bg-navy-700 px-6 py-3 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
        >
          Add Test User
        </button>
      </div>

      <InlineError error={actionError} />

      {isError ? (
        <ErrorState error={error} onRetry={() => refetch()} />
      ) : isLoading ? (
        <LoadingState label='Loading test users…' />
      ) : users.length === 0 ? (
        <EmptyState
          title='No test users yet.'
          description='Add an account to give it early access to unreleased features.'
        />
      ) : (
        <div className='flex flex-1 flex-col'>
          <ResponsiveTable
            columns={columns}
            rows={users}
            getRowKey={(r) => r._id}
            minWidth={720}
            className={isFetching ? 'pointer-events-none opacity-50' : ''}
            renderActions={(user) => (
              <button
                type='button'
                onClick={() => setDeleting(user)}
                className='font-medium text-destructive outline-none transition-colors hover:text-destructive/80 focus-visible:underline'
              >
                Delete
              </button>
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

      <TestUserDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open)
          if (!open) setDialogError(null)
        }}
        onSubmit={handleSubmit}
        isSubmitting={lookupTester.isPending || createTestUser.isPending}
        error={dialogError}
      />

      <ConfirmActionDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title='Remove Test User'
        description={`Are you sure you want to remove ${deleting?.fullName ?? 'this user'}? They will lose access to unreleased features.`}
        confirmLabel='Remove'
        destructive
        isPending={deleteTestUser.isPending}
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

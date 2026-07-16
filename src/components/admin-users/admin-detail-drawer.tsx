import { useState } from 'react'
import {
  DetailDrawer,
  DetailSection,
  InfoCard,
  ActionSuccessDialog,
  NoteDialog,
} from '@/components/common'
import { formatFullDate, formatDateTime } from '@/lib/utils'
import CloseIcon from '@/assets/svgs/CloseIcon'
import type { AdminStatus } from '@/types/admin'
import {
  ADMIN_ROLE_LABEL,
  ADMIN_STATUS_LABEL,
  type AdminDetail,
} from './admin-users.data'
import { ChangeRoleDialog } from './change-role-dialog'

interface AdminDetailDrawerProps {
  admin: AdminDetail | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

type ActiveModal = 'change-role' | 'deactivate' | null

interface SuccessState {
  title: string
  description: string
}

export function AdminDetailDrawer({
  admin,
  open,
  onOpenChange,
}: AdminDetailDrawerProps) {
  const [status, setStatus] = useState<AdminStatus>(admin?.status ?? 'invited')
  const [trackedId, setTrackedId] = useState(admin?.id)
  const [role, setRole] = useState(admin?.role ?? '')
  const [modal, setModal] = useState<ActiveModal>(null)
  const [success, setSuccess] = useState<SuccessState | null>(null)

  if (admin && admin.id !== trackedId) {
    setTrackedId(admin.id)
    setStatus(admin.status)
    setRole(admin.role)
  }

  const handleResetPassword = () => {
    console.log('[admin-action]', 'reset-password', admin?.id)
    setSuccess({
      title: 'Password Reset Sent',
      description: 'A password reset link has been sent to this admin.',
    })
  }

  const handleChangeRole = (newRole: string) => {
    console.log('[admin-action]', 'change-role', admin?.id, newRole)
    setRole(newRole)
    setModal(null)
    setSuccess({
      title: 'Role Updated',
      description: `This admin's role has been changed to ${ADMIN_ROLE_LABEL[newRole as keyof typeof ADMIN_ROLE_LABEL] ?? newRole}.`,
    })
  }

  const handleDeactivate = (reason: string) => {
    console.log('[admin-action]', 'deactivate', admin?.id, reason)
    setStatus('suspended')
    setModal(null)
    setSuccess({
      title: 'Admin Deactivated',
      description: 'This admin account has been deactivated.',
    })
  }

  const handleActivate = () => {
    console.log('[admin-action]', 'activate', admin?.id)
    setStatus('active')
    setSuccess({
      title: 'Admin Activated',
      description: 'This admin account has been activated.',
    })
  }

  const inactive = status === 'suspended'

  return (
    <>
      <DetailDrawer
        open={open}
        onOpenChange={onOpenChange}
        title={admin ? `Admin ${admin.name}` : 'Admin details'}
      >
        {admin && (
          <div className='flex h-full flex-col'>
            <div className='flex-1 overflow-y-auto p-6 sm:py-8'>
              <header className='flex items-start justify-between gap-4'>
                <div>
                  <h2 className='text-xl font-bold text-foreground sm:text-2xl'>
                    Admin — {admin.name}
                  </h2>
                  <p className='mt-1 text-sm text-muted-foreground'>
                    {admin.email}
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

              <div className='mt-7'>
                <DetailSection title='Admin Information'>
                  <InfoCard
                    rows={[
                      { label: 'Name:', value: admin.name },
                      { label: 'Email:', value: admin.email },
                      {
                        label: 'Role:',
                        value:
                          ADMIN_ROLE_LABEL[
                            role as keyof typeof ADMIN_ROLE_LABEL
                          ] ?? role,
                      },
                      {
                        label: 'Status:',
                        value: ADMIN_STATUS_LABEL[status],
                        valueClassName: inactive
                          ? 'text-[#3A3A3A]'
                          : 'text-[#2F9E44]',
                      },
                      {
                        label: 'Created:',
                        value: formatFullDate(admin.createdAt),
                      },
                      {
                        label: 'Last Login:',
                        value: formatDateTime(admin.lastLoginAt),
                      },
                    ]}
                  />
                </DetailSection>
              </div>
            </div>

            <footer className='flex flex-col gap-4 border-t border-[#F1F1F1] p-6'>
              <div className='grid grid-cols-2 gap-4'>
                <button
                  type='button'
                  onClick={handleResetPassword}
                  className='rounded-full border border-destructive bg-card py-3.5 text-sm font-semibold text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
                >
                  Reset Password
                </button>
                <button
                  type='button'
                  onClick={() => setModal('change-role')}
                  className='rounded-full bg-navy-700 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Change Role
                </button>
              </div>
              {inactive ? (
                <button
                  type='button'
                  onClick={handleActivate}
                  className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Activate Admin
                </button>
              ) : (
                <button
                  type='button'
                  onClick={() => setModal('deactivate')}
                  className='rounded-full border border-navy-700 bg-card py-3.5 text-sm font-semibold text-navy-700 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-navy-700/40'
                >
                  Deactivate Admin
                </button>
              )}
            </footer>
          </div>
        )}
      </DetailDrawer>

      <ChangeRoleDialog
        open={modal === 'change-role'}
        onOpenChange={(value) => !value && setModal(null)}
        onConfirm={handleChangeRole}
      />

      <NoteDialog
        open={modal === 'deactivate'}
        onOpenChange={(value) => !value && setModal(null)}
        title='Deactivate Admin'
        label='Reason:'
        confirmLabel='Confirm Deactivation'
        onSubmit={handleDeactivate}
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

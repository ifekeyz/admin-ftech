import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import { useAuthStore } from '@/stores/auth.store'
import { ChangePasswordForm } from '@/components/auth'
import { ROLE_LABEL, STATUS_LABEL, initialsOf } from '@/lib/admin-labels'

function formatDate(value?: string) {
  if (!value) return '—'
  return new Date(value).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}

export default function ProfilePage() {
  usePageHeader('Profile', 'Manage your account and password')

  const admin = useAuthStore((s) => s.admin)

  return (
    <>
      <Helmet>
        <title>Profile · Dasamonie</title>
      </Helmet>

      <div className='flex flex-col gap-5'>
        {/* Account details */}
        <section className='rounded-[16px] bg-card p-5 sm:p-8'>
          <div className='flex items-center gap-4'>
            <span className='grid size-14 shrink-0 place-items-center rounded-full bg-[#2F7D32] text-lg font-bold text-white'>
              {admin ? initialsOf(admin.fullName) : '—'}
            </span>
            <div className='min-w-0'>
              <h2 className='truncate text-lg font-bold text-foreground'>
                {admin?.fullName ?? '—'}
              </h2>
              <p className='truncate text-sm text-muted-foreground'>
                {admin?.email ?? '—'}
              </p>
            </div>
          </div>

          <dl className='mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2'>
            <div>
              <dt className='text-xs font-medium text-muted-foreground'>Role</dt>
              <dd className='mt-1 text-sm font-semibold text-foreground'>
                {admin ? ROLE_LABEL[admin.role] : '—'}
              </dd>
            </div>
            <div>
              <dt className='text-xs font-medium text-muted-foreground'>
                Status
              </dt>
              <dd className='mt-1 text-sm font-semibold text-foreground'>
                {admin ? STATUS_LABEL[admin.status] : '—'}
              </dd>
            </div>
            <div>
              <dt className='text-xs font-medium text-muted-foreground'>
                Last login
              </dt>
              <dd className='mt-1 text-sm font-semibold text-foreground'>
                {formatDate(admin?.lastLoginAt)}
              </dd>
            </div>
          </dl>
        </section>

        {/* Change password */}
        <section className='rounded-[16px] bg-card p-5 sm:p-8'>
          <h2 className='text-lg font-bold text-foreground'>Change Password</h2>
          <p className='mt-1 text-sm text-muted-foreground'>
            Verify with a code sent to your email, then set your new password.
          </p>
          <div className='mt-6'>
            <ChangePasswordForm />
          </div>
        </section>
      </div>
    </>
  )
}

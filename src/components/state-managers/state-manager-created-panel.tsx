import SuccessIcon from '@/assets/svgs/SuccessIcon'
import { InfoCard, type InfoRow } from '@/components/common'
import type { RegisteredStateManager } from '@/types/state-manager'

interface StateManagerCreatedPanelProps {
  manager: RegisteredStateManager | null
  email: string
  onReset: () => void
}

export function StateManagerCreatedPanel({
  manager,
  email,
  onReset,
}: StateManagerCreatedPanelProps) {
  const rows: InfoRow[] = [
    ...(manager?.fullName
      ? [{ label: 'Full name', value: manager.fullName }]
      : []),
    { label: 'Email', value: manager?.email ?? email },
    ...(manager?.state ? [{ label: 'State', value: manager.state }] : []),
    ...(manager?.accountManagerIdentity
      ? [
          {
            label: 'Account manager ID',
            value: manager.accountManagerIdentity,
          },
        ]
      : []),
  ]

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex items-start gap-4'>
        <div className='grid size-12 shrink-0 place-items-center rounded-full bg-brand-500 text-white'>
          <span className='size-6'>
            <SuccessIcon />
          </span>
        </div>
        <div className='min-w-0'>
          <h2 className='text-lg font-bold text-foreground'>
            State Manager account created
          </h2>
          <p className='mt-1 text-sm text-muted-foreground'>
            They can now log in to the Agents app with their email address.
          </p>
        </div>
      </div>

      <InfoCard rows={rows} />

      <button
        type='button'
        onClick={onReset}
        className='self-start rounded-full bg-navy-700 px-10 py-3.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
      >
        Register another
      </button>
    </div>
  )
}

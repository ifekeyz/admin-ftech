export type AccountAction =
  | 'suspend'
  | 'soft-block'
  | 'deactivate'
  | 'unlock'
  | 'update-contact'
  | 'revoke-devices'

const ACTIONS: { key: AccountAction; label: string }[] = [
  { key: 'suspend', label: 'Suspend Account' },
  { key: 'soft-block', label: 'Soft Block Account' },
  { key: 'deactivate', label: 'Deactivate Account' },
  { key: 'unlock', label: 'Unlock Account' },
  { key: 'update-contact', label: 'Update Contact Info' },
  { key: 'revoke-devices', label: 'Revoke Device Access' },
]

interface AccountActionsProps {
  onAction: (action: AccountAction) => void
}

export function AccountActions({ onAction }: AccountActionsProps) {
  return (
    <div className='grid grid-cols-2 gap-3 rounded-[12px] border border-[#D2D2D2] p-4'>
      {ACTIONS.map((action) => (
        <button
          key={action.key}
          type='button'
          onClick={() => onAction(action.key)}
          className='rounded-[8px] border border-[#031E3C] bg-card px-3 py-3 text-sm font-semibold text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand-500/40'
        >
          {action.label}
        </button>
      ))}
    </div>
  )
}

import { Panel } from './panel'
import { FlaggedAccountItem } from './flagged-account-item'
import { FLAGGED_ACCOUNTS } from './dashboard.data'

export function FlaggedAccounts() {
  return (
    <Panel
      title='Flagged Accounts'
      subtitle='Accounts flagged for review due to suspicious activity.'
    >
      <ul className='flex flex-col gap-2.5'>
        {FLAGGED_ACCOUNTS.map((account) => (
          <FlaggedAccountItem key={account.id} account={account} />
        ))}
      </ul>
    </Panel>
  )
}

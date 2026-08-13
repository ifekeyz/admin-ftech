import { formatNaira } from '@/lib/utils'
import { useTransactionVolume, useKycDocuments, useUsers } from '@/hooks'
import WalletsIcon from '@/assets/svgs/WalletsIcon'
import UsersIcon from '@/assets/svgs/UsersIcon'
import ReportsIcon from '@/assets/svgs/ReportsIcon'
import { StatCard } from './stat-card'

export function StatsOverview() {
  const volume = useTransactionVolume({ period: 'all_time' })
  const kycQueue = useKycDocuments({ status: 'pending', limit: 1 })
  const users = useUsers({ page: 1, limit: 1 })

  const transactionVolumeValue = volume.isError
    ? '—'
    : volume.isLoading || !volume.data
      ? '…'
      : formatNaira(volume.data.totalAmount)

  const totalUsersValue = users.isError
    ? '—'
    : users.isLoading || !users.data
      ? '…'
      : users.data.total.toLocaleString()

  const kycQueueLabel =
    !kycQueue.isError && kycQueue.data
      ? `KYC Queue · ${kycQueue.data.total.toLocaleString()} pending`
      : undefined

  const totalTransactionsValue = volume.isError
    ? '—'
    : volume.isLoading || !volume.data
      ? '…'
      : volume.data.totalCount.toLocaleString()

  return (
    <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
      <div className='sm:col-span-2 lg:col-span-1'>
        <StatCard
          tone='hero'
          label='Transaction Volume · all time'
          value={transactionVolumeValue}
          icon={
            <span className='size-6'>
              <WalletsIcon />
            </span>
          }
        />
      </div>
      <StatCard
        label='Total Users'
        value={totalUsersValue}
        subtitle={kycQueueLabel}
        icon={
          <span className='size-6'>
            <UsersIcon />
          </span>
        }
      />
      <StatCard
        label='Total Transactions'
        value={totalTransactionsValue}
        icon={
          <span className='size-6'>
            <ReportsIcon />
          </span>
        }
      />
    </div>
  )
}

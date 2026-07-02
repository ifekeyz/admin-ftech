import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { usePageHeader } from '@/hooks'
import {
  WithdrawalRequestsTable,
  WithdrawalRequestDrawer,
} from '@/components/savings'
import {
  WITHDRAWAL_REQUEST_ROWS,
  WITHDRAWAL_REQUEST_DETAILS,
} from '@/components/savings/savings.data'
import type {
  WithdrawalRequestRow,
  WithdrawalRequestDetail,
} from '@/types/savings'

export default function SavingsWithdrawalRequestsPage() {
  usePageHeader('Withdrawal Requests', 'Review and approve or reject pending withdrawal requests')
  const [selected, setSelected] = useState<WithdrawalRequestDetail | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleView = (row: WithdrawalRequestRow) => {
    const detail = WITHDRAWAL_REQUEST_DETAILS[row.requestId] ?? null
    setSelected(detail)
    setDrawerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>Withdrawal Requests · Savings · Dasamonie</title>
      </Helmet>

      <div className='flex flex-1 flex-col gap-5'>
        <WithdrawalRequestsTable
          rows={WITHDRAWAL_REQUEST_ROWS}
          onView={handleView}
          className='flex-1'
        />
      </div>

      <WithdrawalRequestDrawer
        request={selected}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
      />
    </>
  )
}

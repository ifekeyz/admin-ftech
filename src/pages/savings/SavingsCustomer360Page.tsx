import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams, Navigate } from 'react-router-dom'
import { usePageHeader } from '@/hooks'
import {
  Customer360Header,
  CustomerPlansTable,
  PlanLedgerDrawer,
} from '@/components/savings'
import {
  CUSTOMER_SUMMARIES,
  CUSTOMER_PLAN_ROWS,
  PLAN_LEDGER_ENTRIES,
} from '@/components/savings/savings.data'
import type { CustomerPlanRow } from '@/types/savings'

export default function SavingsCustomer360Page() {
  const { customerId } = useParams<{ customerId: string }>()
  const [selectedPlan, setSelectedPlan] = useState<CustomerPlanRow | null>(null)
  const [ledgerOpen, setLedgerOpen] = useState(false)

  const customer = customerId ? CUSTOMER_SUMMARIES[customerId] : undefined
  const plans = customerId ? (CUSTOMER_PLAN_ROWS[customerId] ?? []) : []

  usePageHeader(customer?.name ?? 'Customer', 'All savings plans held by this customer')

  if (!customer) return <Navigate to='/savings' replace />

  const handleViewLedger = (plan: CustomerPlanRow) => {
    setSelectedPlan(plan)
    setLedgerOpen(true)
  }

  return (
    <>
      <Helmet>
        <title>{`${customer.name} · Savings · Dasamonie`}</title>
      </Helmet>

      <div className='flex flex-col gap-5'>
        <Customer360Header customer={customer} />
        <CustomerPlansTable rows={plans} onViewLedger={handleViewLedger} />
      </div>

      <PlanLedgerDrawer
        plan={selectedPlan}
        entries={PLAN_LEDGER_ENTRIES}
        open={ledgerOpen}
        onOpenChange={setLedgerOpen}
      />
    </>
  )
}

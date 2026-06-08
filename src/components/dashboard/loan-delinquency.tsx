import { Panel } from './panel'
import { SummaryPill } from './summary-pill'
import { LoanTable } from './loan-table'
import { LOANS, LOAN_SUMMARY } from './dashboard.data'

export function LoanDelinquency() {
  return (
    <Panel
      title='Loan Delinquency'
      subtitle='Summary of overdue and at-risk loan accounts.'
    >
      <div className='grid grid-cols-2 gap-3'>
        <SummaryPill
          label='At Risk'
          value={LOAN_SUMMARY.atRisk}
          className='bg-[#FF383C1A]'
        />
        <SummaryPill
          label='Overdue'
          value={LOAN_SUMMARY.overdue}
          className='bg-[#FF383C1A]'
        />
      </div>
      <div className='mt-5 sm:mt-6'>
        <LoanTable rows={LOANS} />
      </div>
    </Panel>
  )
}

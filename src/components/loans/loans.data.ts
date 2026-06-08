export type LoanStatus = 'Approve' | 'Declined' | 'Under Review'

export interface LoanRow {
  id: string
  loanId: string
  user: string
  amount: string
  tenor: string
  status: LoanStatus
  date: string
}

export type RepaymentStatus = 'Pending' | 'Paid' | 'Overdue'

export interface LoanRepayment {
  id: string
  installment: number
  dueDate: string
  amount: string
  status: RepaymentStatus
}

export interface LoanDetail {
  id: string
  user: string
  loanId: string
  amount: string
  tenor: string
  interestRate: string
  creditScore: string
  repaymentHistory: string
  repayments: LoanRepayment[]
}

export const LOAN_STATUS_FILTERS = [
  'All',
  'Approve',
  'Declined',
  'Under Review',
] as const

export type LoanStatusFilter = (typeof LOAN_STATUS_FILTERS)[number]

export const DATE_RANGES = [
  'Last 7 days',
  'Last 30 days',
  'Last 90 days',
  'This year',
] as const

export type DateRange = (typeof DATE_RANGES)[number]

export const LOANS: LoanRow[] = [
  {
    id: '1',
    loanId: 'LN001',
    user: 'John Doe',
    amount: '₦20,000',
    tenor: '6 Months',
    status: 'Approve',
    date: '12 Mar 2026',
  },
  {
    id: '2',
    loanId: 'LN002',
    user: 'Aisha Bello',
    amount: '₦5,000',
    tenor: '3 Months',
    status: 'Declined',
    date: '12 Mar 2026',
  },
  {
    id: '3',
    loanId: 'LN045',
    user: 'John Doe',
    amount: '₦20,000',
    tenor: '4 Months',
    status: 'Under Review',
    date: '12 Mar 2026',
  },
  {
    id: '4',
    loanId: 'LN001',
    user: 'John Doe',
    amount: '₦20,000',
    tenor: '6 Months',
    status: 'Approve',
    date: '12 Mar 2026',
  },
  {
    id: '5',
    loanId: 'LN045',
    user: 'John Doe',
    amount: '₦20,000',
    tenor: '4 Months',
    status: 'Under Review',
    date: '12 Mar 2026',
  },
  {
    id: '6',
    loanId: 'LN002',
    user: 'Aisha Bello',
    amount: '₦5,000',
    tenor: '3 Months',
    status: 'Declined',
    date: '12 Mar 2026',
  },
]

export const LOANS_TOTAL = 234
export const LOANS_PAGE_SIZE = 6

export function getLoanDetail(row: LoanRow): LoanDetail {
  return {
    id: row.id,
    user: row.user,
    loanId: row.loanId,
    amount: '₦200,000',
    tenor: '6 months',
    interestRate: '10%',
    creditScore: '720',
    repaymentHistory: 'Good',
    repayments: [
      {
        id: 'r1',
        installment: 1,
        dueDate: '1 Apr',
        amount: '₦40,000',
        status: 'Pending',
      },
      {
        id: 'r2',
        installment: 2,
        dueDate: '1 May',
        amount: '₦40,000',
        status: 'Pending',
      },
      {
        id: 'r3',
        installment: 3,
        dueDate: '1 June',
        amount: '₦40,000',
        status: 'Pending',
      },
    ],
  }
}

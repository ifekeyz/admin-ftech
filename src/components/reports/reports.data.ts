export const REPORTS = [
  'Transaction Report',
  'Revenue Report',
  'KYC Report',
  'Loan Portfolio Report',
] as const

export type ReportName = (typeof REPORTS)[number]

export const REPORT_FORMATS = ['PDF', 'CSV', 'Excel'] as const

export type ResultStatus = 'Successful' | 'Pending' | 'Failed'

export interface ReportResultRow {
  id: string
  date: string
  user: string
  amount: string
  status: ResultStatus
}

export interface ChartPoint {
  x: number
  value: number
}

export interface ReportResult {
  name: ReportName
  dateRange: string
  rows: ReportResultRow[]
  trend: ChartPoint[]
}

const RESULT_ROWS: ReportResultRow[] = [
  {
    id: '1',
    date: '12 Mar',
    user: 'John Doe',
    amount: '₦20,000',
    status: 'Successful',
  },
  {
    id: '2',
    date: '11 Mar',
    user: 'Aisha B',
    amount: '₦2,000',
    status: 'Pending',
  },
  {
    id: '3',
    date: '10 Mar',
    user: 'Credit',
    amount: '₦2,000',
    status: 'Failed',
  },
  {
    id: '4',
    date: '10 Mar',
    user: 'Credit',
    amount: '₦2,000',
    status: 'Failed',
  },
  {
    id: '5',
    date: '10 Mar',
    user: 'Credit',
    amount: '₦2,000',
    status: 'Failed',
  },
]

const TREND: ChartPoint[] = [
  { x: 400, value: 122000 },
  { x: 600, value: 158000 },
  { x: 800, value: 142000 },
  { x: 1000, value: 195000 },
  { x: 1200, value: 210000 },
  { x: 1400, value: 178000 },
  { x: 1600, value: 98000 },
]

export function getReportResult(name: ReportName): ReportResult {
  return {
    name,
    dateRange: 'Dec 22th, 2026 - Mar 12th 2026',
    rows: RESULT_ROWS,
    trend: TREND,
  }
}

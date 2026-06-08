import SearchIcon from '@/assets/svgs/SearchIcon'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  LOAN_STATUS_FILTERS,
  DATE_RANGES,
  type LoanStatusFilter,
  type DateRange,
} from './loans.data'

interface LoansFiltersProps {
  search: string
  onSearchChange: (value: string) => void
  status: LoanStatusFilter
  onStatusChange: (value: LoanStatusFilter) => void
  dateRange: DateRange | ''
  onDateRangeChange: (value: DateRange) => void
}

const triggerClass =
  'h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'

export function LoansFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  dateRange,
  onDateRangeChange,
}: LoansFiltersProps) {
  return (
    <div className='grid grid-cols-1 gap-5 lg:grid-cols-[1fr_auto_auto]'>
      <div className='flex flex-col gap-3'>
        <h2 className='text-lg font-semibold text-foreground'>Search</h2>
        <div className='relative'>
          <span className='pointer-events-none absolute inset-y-0 left-5 grid place-items-center text-black'>
            <span className='size-5'>
              <SearchIcon />
            </span>
          </span>
          <input
            type='search'
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder='Search by Name, User ID'
            aria-label='Search loans'
            className='h-13 w-full rounded-[10px] border border-[#E7E7E7] bg-[#F6F6F6] pr-5 pl-13 text-base text-foreground placeholder:text-[#868686] outline-none transition-colors focus:border-brand-500 focus:bg-card focus:ring-2 focus:ring-brand-500/25'
          />
        </div>
      </div>

      <div className='flex flex-col gap-3 lg:w-[200px]'>
        <h2 className='text-lg font-semibold text-foreground'>Status</h2>
        <Select
          value={status}
          onValueChange={(v) => onStatusChange(v as LoanStatusFilter)}
        >
          <SelectTrigger aria-label='Filter by status' className={triggerClass}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {LOAN_STATUS_FILTERS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className='flex flex-col gap-3 lg:w-[200px]'>
        <h2 className='text-lg font-semibold text-foreground'>Date Range</h2>
        <Select
          value={dateRange}
          onValueChange={(v) => onDateRangeChange(v as DateRange)}
        >
          <SelectTrigger
            aria-label='Filter by date range'
            className={triggerClass}
          >
            <SelectValue placeholder='Select Range' />
          </SelectTrigger>
          <SelectContent>
            {DATE_RANGES.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

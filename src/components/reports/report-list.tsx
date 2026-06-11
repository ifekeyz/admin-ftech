import { cn } from '@/lib/utils'
import { REPORTS, type ReportName } from './reports.data'

interface ReportListProps {
  selected: ReportName
  onSelect: (report: ReportName) => void
}

export function ReportList({ selected, onSelect }: ReportListProps) {
  return (
    <div className='flex flex-col'>
      <div className='grid grid-cols-2 rounded-[10px] bg-brand-100 px-6 py-4 text-foreground'>
        <span className='font-bold'>Report Name</span>
        <span className='font-bold'>Action</span>
      </div>

      <div className='rounded-[12px] border border-[#D2D2D266]'>
        {REPORTS.map((report) => {
          const isSelected = report === selected
          return (
            <div
              key={report}
              className='grid grid-cols-2 items-center border-b border-[#F1F1F1] px-6 py-5 last:border-0'
            >
              <span className='text-foreground'>{report}</span>
              <button
                type='button'
                onClick={() => onSelect(report)}
                disabled={isSelected}
                className={cn(
                  'w-fit rounded-[8px] px-6 py-3 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-navy-700/40',
                  isSelected
                    ? 'cursor-not-allowed bg-muted text-muted-foreground'
                    : 'bg-navy-700 text-white hover:bg-navy-600',
                )}
              >
                Generate
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

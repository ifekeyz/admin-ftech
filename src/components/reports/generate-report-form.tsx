import { useState } from 'react'
import { DatePicker } from '@/components/common'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { REPORT_FORMATS, type ReportName } from './reports.data'

interface GenerateReportFormProps {
  report: ReportName
  onGenerate: (format: string) => void
}

export function GenerateReportForm({
  report,
  onGenerate,
}: GenerateReportFormProps) {
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [format, setFormat] = useState('')
  const [error, setError] = useState(false)

  const handleGenerate = () => {
    if (!format) {
      setError(true)
      return
    }
    console.log('[report]', 'generate', report, { startDate, endDate, format })
    onGenerate(format)
  }

  return (
    <div className='rounded-[16px] border border-[#D2D2D266] p-6 sm:p-8'>
      <h2 className='text-center text-xl font-bold text-foreground'>
        Generate Report — {report}
      </h2>

      <div className='mt-8 flex flex-col gap-5'>
        <div className='flex flex-col gap-2'>
          <label className='text-sm font-semibold text-foreground'>
            Date Range:
          </label>
          <div className='flex gap-3'>
            <DatePicker
              value={startDate}
              onChange={setStartDate}
              placeholder='Start Date'
              ariaLabel='Start date'
            />
            <DatePicker
              value={endDate}
              onChange={setEndDate}
              placeholder='End Date'
              ariaLabel='End date'
            />
          </div>
        </div>

        <div className='flex flex-col gap-2'>
          <label className='text-sm font-semibold text-foreground'>Format:</label>
          <Select
            value={format}
            onValueChange={(v) => {
              setFormat(v ?? '')
              setError(false)
            }}
          >
            <SelectTrigger
              aria-label='Select format'
              aria-invalid={error}
              className='h-13! w-full rounded-[10px] border-[#E7E7E7] bg-[#F6F6F6] px-4 text-sm'
            >
              <SelectValue placeholder='Select format' />
            </SelectTrigger>
            <SelectContent>
              {REPORT_FORMATS.map((f) => (
                <SelectItem key={f} value={f}>
                  {f}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {error && <p className='text-xs text-destructive'>Select a format</p>}
        </div>

        <button
          type='button'
          onClick={handleGenerate}
          className='mt-2 w-full rounded-[12px] bg-navy-700 py-4 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
        >
          Generate Report
        </button>
      </div>
    </div>
  )
}

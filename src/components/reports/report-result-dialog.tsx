import { lazy, Suspense } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { cn } from '@/lib/utils'
import CloseIcon from '@/assets/svgs/CloseIcon'
import { type ReportResult, type ResultStatus } from './reports.data'

const VolumeTrendChart = lazy(() =>
  import('./volume-trend-chart').then((m) => ({ default: m.VolumeTrendChart }))
)

const STATUS_COLOR: Record<ResultStatus, string> = {
  Successful: 'text-[#2F9E44]',
  Pending: 'text-[#E08A3C]',
  Failed: 'text-[#E03131]',
}

interface ReportResultDialogProps {
  result: ReportResult | null
  onOpenChange: (open: boolean) => void
  onExport: () => void
}

export function ReportResultDialog({
  result,
  onOpenChange,
  onExport,
}: ReportResultDialogProps) {
  return (
    <Dialog.Root open={result !== null} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className='fixed inset-0 z-60 bg-black/40 backdrop-blur-sm data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0' />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-60 flex max-h-[90vh] w-[calc(100%-2rem)] max-w-[720px] -translate-x-1/2 -translate-y-1/2 flex-col',
            'rounded-[20px] bg-card shadow-[0px_2px_14.6px_0px_#00000040] outline-none',
            'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95'
          )}
        >
          <header className='flex items-start justify-between gap-4 border-b border-[#F1F1F1] px-6 py-5 sm:px-8'>
            <div>
              <Dialog.Title className='text-xl font-bold text-foreground'>
                {result?.name}
              </Dialog.Title>
              <p className='mt-1 text-sm text-muted-foreground'>
                {result?.dateRange}
              </p>
            </div>
            <div className='flex items-center gap-3'>
              <button
                type='button'
                onClick={onExport}
                className='rounded-full bg-navy-700 px-7 py-2.5 text-sm font-semibold text-white outline-none transition-colors hover:bg-navy-600 focus-visible:ring-2 focus-visible:ring-navy-700/40'
              >
                Export
              </button>
              <button
                type='button'
                onClick={() => onOpenChange(false)}
                aria-label='Close'
                className='grid shrink-0 place-items-center rounded-full text-destructive outline-none transition-colors hover:bg-destructive/10 focus-visible:ring-2 focus-visible:ring-destructive/40'
              >
                <span className='size-7'>
                  <CloseIcon />
                </span>
              </button>
            </div>
          </header>

          <div className='flex flex-col gap-6 overflow-y-auto p-6 sm:p-8'>
            <div className='overflow-x-auto'>
              <table className='w-full min-w-[480px] border-collapse text-sm'>
                <thead>
                  <tr className='bg-brand-100 text-left text-foreground'>
                    <th className='rounded-l-[8px] px-5 py-3 font-medium'>
                      Date
                    </th>
                    <th className='px-5 py-3 font-medium'>User</th>
                    <th className='px-5 py-3 font-medium'>Amount</th>
                    <th className='rounded-r-[8px] px-5 py-3 font-medium'>
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {result?.rows.map((row) => (
                    <tr
                      key={row.id}
                      className='border-b border-[#F1F1F1] last:border-0'
                    >
                      <td className='px-5 py-3 text-foreground'>{row.date}</td>
                      <td className='px-5 py-3 text-foreground'>{row.user}</td>
                      <td className='px-5 py-3 text-foreground'>
                        {row.amount}
                      </td>
                      <td
                        className={cn(
                          'px-5 py-3 font-medium',
                          STATUS_COLOR[row.status]
                        )}
                      >
                        {row.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {result && (
              <Suspense
                fallback={
                  <div className='h-[330px] rounded-[12px] border border-[#D2D2D266]' />
                }
              >
                <VolumeTrendChart data={result.trend} />
              </Suspense>
            )}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

import { useRef } from 'react'
import { buildPages } from '@/lib/buildPages'
import { cn } from '@/lib/utils'

interface PaginationProps {
  page: number
  totalPages: number
  rangeLabel: string
  onPageChange: (page: number) => void
  siblingCount?: number
}

export function Pagination({
  page,
  totalPages,
  rangeLabel,
  onPageChange,
  siblingCount = 1,
}: PaginationProps) {
  const items = buildPages(page, totalPages, siblingCount)
  const anchorRef = useRef<HTMLDivElement>(null)

  const goToPage = (next: number) => {
    onPageChange(next)
    const scrollParent = anchorRef.current?.closest('.overflow-y-auto')
    scrollParent?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div
      ref={anchorRef}
      className='flex flex-col items-center justify-between gap-4 sm:flex-row'
    >
      <p className='text-sm text-[#3A3A3A]'>{rangeLabel}</p>

      <div className='flex items-center gap-2'>
        <button
          type='button'
          onClick={() => goToPage(page - 1)}
          disabled={page <= 1}
          className='min-h-11 rounded-[8px] border border-[#D2D2D2] bg-card px-4 py-2 text-sm font-medium text-[#3A3A3A] outline-none transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0 sm:px-3'
        >
          Previous
        </button>

        <span className='px-2 text-sm font-medium text-foreground sm:hidden'>
          Page {page} of {totalPages}
        </span>

        <div className='hidden items-center gap-2 sm:flex'>
          {items.map((item, index) =>
            item === 'ellipsis' ? (
              <span
                key={`ellipsis-${index}`}
                aria-hidden
                className='grid size-9 place-items-center text-sm text-muted-foreground'
              >
                …
              </span>
            ) : (
              <button
                key={item}
                type='button'
                onClick={() => goToPage(item)}
                aria-current={item === page ? 'page' : undefined}
                className={cn(
                  'size-9 rounded-lg border text-sm font-medium outline-none transition-colors',
                  item === page
                    ? 'border-navy-700 bg-navy-700 text-white'
                    : 'border-[#D2D2D2] bg-card text-foreground hover:bg-muted'
                )}
              >
                {item}
              </button>
            )
          )}
        </div>

        <button
          type='button'
          onClick={() => goToPage(page + 1)}
          disabled={page >= totalPages}
          className='min-h-11 rounded-[8px] border border-[#D2D2D2] bg-card px-4 py-2 text-sm font-medium text-[#3A3A3A] outline-none transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-0 sm:px-3'
        >
          Next
        </button>
      </div>
    </div>
  )
}

import { buildPages } from '@/lib/buildPages'
import { cn } from '@/lib/utils'

interface UsersPaginationProps {
  page: number
  totalPages: number
  rangeLabel: string
  onPageChange: (page: number) => void
  siblingCount?: number
}

export function UsersPagination({
  page,
  totalPages,
  rangeLabel,
  onPageChange,
  siblingCount = 1,
}: UsersPaginationProps) {
  const items = buildPages(page, totalPages, siblingCount)

  return (
    <div className='flex flex-col items-center justify-between gap-4 sm:flex-row'>
      <p className='text-sm text-[#3A3A3A]'>{rangeLabel}</p>

      <div className='flex items-center gap-2'>
        <button
          type='button'
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className='rounded-[8px] border border-[#D2D2D2] bg-card px-3 py-2 text-sm font-medium text-[#3A3A3A] outline-none transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50'
        >
          Previous
        </button>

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
              onClick={() => onPageChange(item)}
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

        <button
          type='button'
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className='rounded-[8px] border border-[#D2D2D2] bg-card px-3 py-2 text-sm font-medium text-[#3A3A3A] outline-none transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50'
        >
          Next
        </button>
      </div>
    </div>
  )
}

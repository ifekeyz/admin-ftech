import { type ReactNode, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ResponsiveColumn<T> {
  key: string
  header: ReactNode
  render: (row: T) => ReactNode
  primary?: boolean
  hideOnMobile?: boolean
  collapsible?: boolean
  headerClassName?: string
  cellClassName?: string
  mobileLabel?: ReactNode
}

interface ResponsiveTableProps<T> {
  columns: ResponsiveColumn<T>[]
  rows: T[]
  getRowKey: (row: T) => string
  renderActions?: (row: T) => ReactNode
  actionHeader?: ReactNode
  actionClassName?: string
  minWidth?: number
  tableTextClassName?: string
  cellPadding?: string
  headerClassName?: string
  className?: string
  fixedLayout?: boolean
  onRowClick?: (row: T) => void
}

export function ResponsiveTable<T>({
  columns,
  rows,
  getRowKey,
  renderActions,
  actionHeader = 'Action',
  actionClassName,
  minWidth = 760,
  tableTextClassName = 'text-sm sm:text-base',
  cellPadding = 'px-5 py-4',
  headerClassName = 'font-bold',
  className,
  fixedLayout = false,
  onRowClick,
}: ResponsiveTableProps<T>) {
  const primary = columns.find((c) => c.primary)
  const basicColumns = columns.filter(
    (c) => !c.primary && !c.hideOnMobile && !c.collapsible,
  )
  const collapsibleColumns = columns.filter(
    (c) => !c.primary && !c.hideOnMobile && c.collapsible,
  )

  return (
    <div className={className}>
      {/* Desktop: real table, horizontal scroll only as a fallback */}
      <div className='hidden overflow-x-auto md:block'>
        <table
          className={cn(
            'w-full border-collapse',
            fixedLayout && 'table-fixed',
            tableTextClassName,
          )}
          style={{ minWidth }}
        >
          <thead>
            <tr className='bg-brand-100 text-left text-foreground'>
              {columns.map((col, index) => (
                <th
                  key={col.key}
                  className={cn(
                    cellPadding,
                    headerClassName,
                    index === 0 && 'rounded-l-[8px]',
                    !renderActions &&
                      index === columns.length - 1 &&
                      'rounded-r-[8px]',
                    col.headerClassName,
                  )}
                >
                  {col.header}
                </th>
              ))}
              {renderActions && (
                <th
                  className={cn(
                    cellPadding,
                    'rounded-r-[8px]',
                    headerClassName,
                    actionClassName,
                  )}
                >
                  {actionHeader}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={getRowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  'border-b border-[#F1F1F1] last:border-0',
                  onRowClick && 'cursor-pointer hover:bg-muted/60',
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      cellPadding,
                      'text-foreground',
                      col.cellClassName,
                    )}
                  >
                    {col.render(row)}
                  </td>
                ))}
                {renderActions && (
                  <td className={cn(cellPadding, actionClassName)}>
                    {renderActions(row)}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: one card per row */}
      <div className='flex flex-col gap-4 md:hidden'>
        {rows.map((row) => (
          <MobileCard
            key={getRowKey(row)}
            row={row}
            primary={primary}
            basicColumns={basicColumns}
            collapsibleColumns={collapsibleColumns}
            renderActions={renderActions}
            onRowClick={onRowClick}
          />
        ))}
      </div>
    </div>
  )
}

interface MobileCardProps<T> {
  row: T
  primary?: ResponsiveColumn<T>
  basicColumns: ResponsiveColumn<T>[]
  collapsibleColumns: ResponsiveColumn<T>[]
  renderActions?: (row: T) => ReactNode
  onRowClick?: (row: T) => void
}

function MobileRow<T>({ col, row }: { col: ResponsiveColumn<T>; row: T }) {
  return (
    <div className='flex items-start justify-between gap-4 text-sm'>
      <dt className='shrink-0 text-muted-foreground'>
        {col.mobileLabel ?? col.header}
      </dt>
      <dd className={cn('text-right text-foreground', col.cellClassName)}>
        {col.render(row)}
      </dd>
    </div>
  )
}

function MobileCard<T>({
  row,
  primary,
  basicColumns,
  collapsibleColumns,
  renderActions,
  onRowClick,
}: MobileCardProps<T>) {
  const [expanded, setExpanded] = useState(false)
  const hasMore = collapsibleColumns.length > 0

  return (
    <div
      onClick={onRowClick ? () => onRowClick(row) : undefined}
      className={cn(
        'flex flex-col gap-3 rounded-[12px] border border-[#F1F1F1] p-4',
        onRowClick && 'cursor-pointer',
      )}
    >
      {primary && (
        <div className='text-base font-bold text-foreground'>
          {primary.render(row)}
        </div>
      )}

      <dl className='flex flex-col gap-2.5'>
        {basicColumns.map((col) => (
          <MobileRow key={col.key} col={col} row={row} />
        ))}
        {expanded &&
          collapsibleColumns.map((col) => (
            <MobileRow key={col.key} col={col} row={row} />
          ))}
      </dl>

      {hasMore && (
        <button
          type='button'
          onClick={(e) => {
            e.stopPropagation()
            setExpanded((v) => !v)
          }}
          aria-expanded={expanded}
          className='flex items-center gap-1 self-start text-sm font-medium text-brand-600 outline-none'
        >
          {expanded ? 'Show less' : 'Show more'}
          <ChevronDown
            className={cn(
              'size-4 transition-transform',
              expanded && 'rotate-180',
            )}
          />
        </button>
      )}

      {renderActions && (
        <div
          onClick={(e) => e.stopPropagation()}
          className='mt-1 border-t border-[#F1F1F1] pt-3 [&>button]:min-h-11 [&>button]:w-full [&>button]:justify-center'
        >
          {renderActions(row)}
        </div>
      )}
    </div>
  )
}

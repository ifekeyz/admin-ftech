import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { formatNaira, formatNairaCompact } from '@/lib/utils'
import {
  TRANSACTION_VOLUME_CATEGORY_COLOR,
  TRANSACTION_VOLUME_CATEGORY_LABEL,
} from './dashboard.data'
import type { TransactionVolumeCategoryBreakdown } from '@/types/dashboard'

interface CategoryDonutProps {
  categoryBreakdown: TransactionVolumeCategoryBreakdown
  totalAmount: number
}

export function CategoryDonut({
  categoryBreakdown,
  totalAmount,
}: CategoryDonutProps) {
  const entries = (
    Object.entries(categoryBreakdown) as [
      keyof TransactionVolumeCategoryBreakdown,
      { count: number; totalAmount: number },
    ][]
  )
    .filter(([, stats]) => stats.totalAmount > 0)
    .sort((a, b) => b[1].totalAmount - a[1].totalAmount)

  if (entries.length === 0 || totalAmount <= 0) {
    return (
      <div className='grid place-items-center rounded-full bg-muted p-10 text-center text-sm text-muted-foreground'>
        No category data
      </div>
    )
  }

  const chartData = entries.map(([category, stats]) => ({
    category,
    label: TRANSACTION_VOLUME_CATEGORY_LABEL[category],
    value: stats.totalAmount,
  }))

  return (
    <div className='flex flex-col gap-4'>
      <p className='text-xs font-medium text-muted-foreground uppercase tracking-wide'>
        By Category
      </p>
      <div className='flex flex-col items-center gap-5'>
        <div className='relative size-[150px] shrink-0'>
          <ResponsiveContainer width='100%' height='100%'>
            <PieChart>
              <Pie
                data={chartData}
                dataKey='value'
                nameKey='label'
                innerRadius={48}
                outerRadius={72}
                startAngle={90}
                endAngle={-270}
                stroke='none'
              >
                {chartData.map((entry) => (
                  <Cell
                    key={entry.category}
                    fill={TRANSACTION_VOLUME_CATEGORY_COLOR[entry.category]}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, label) => [
                  formatNaira(Number(value)),
                  label,
                ]}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
                wrapperStyle={{ zIndex: 20 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className='pointer-events-none absolute inset-0 grid place-items-center'>
            <div className='flex size-[92px] flex-col items-center justify-center gap-0.5 rounded-full bg-card px-2 text-center'>
              <span className='text-[10px] text-muted-foreground'>Total</span>
              <span className='text-sm font-bold text-foreground'>
                {formatNairaCompact(totalAmount)}
              </span>
            </div>
          </div>
        </div>

        <ul className='flex w-full flex-col gap-2'>
          {entries.map(([category, stats]) => (
            <li
              key={category}
              className='flex items-center gap-2.5 text-sm min-w-0'
            >
              <span
                className='size-2 shrink-0 rounded-[2px]'
                style={{
                  backgroundColor: TRANSACTION_VOLUME_CATEGORY_COLOR[category],
                }}
              />
              <span className='min-w-0 flex-1 truncate text-foreground'>
                {TRANSACTION_VOLUME_CATEGORY_LABEL[category]}
              </span>
              <span className='shrink-0 font-semibold tabular-nums text-foreground'>
                {((stats.totalAmount / totalAmount) * 100).toFixed(1)}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

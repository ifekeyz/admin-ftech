import { useMemo } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { format, isValid } from 'date-fns'
import { formatNaira, formatNairaCompact } from '@/lib/utils'
import type { SoftposStats } from '@/types/softpos'

interface SoftposVolumeChartProps {
  data: SoftposStats['dailyVolume']
}

export function SoftposVolumeChart({ data }: SoftposVolumeChartProps) {
  const points = useMemo(
    () =>
      data.map((entry) => {
        const parsed = new Date(entry.date)
        return {
          label: isValid(parsed) ? format(parsed, 'd MMM') : entry.date,
          totalAmount: entry.totalAmount,
          count: entry.count,
        }
      }),
    [data],
  )

  if (points.length === 0) {
    return (
      <p className='rounded-[12px] border border-[#F1F1F1] p-8 text-center text-sm text-muted-foreground'>
        No SoftPOS sales in this period.
      </p>
    )
  }

  return (
    <div className='rounded-[12px] border border-[#F1F1F1] p-5'>
      <h3 className='text-base font-bold text-foreground'>Daily sales volume</h3>
      <div className='mt-5 h-[260px] w-full'>
        <ResponsiveContainer width='100%' height='100%'>
          <AreaChart data={points} margin={{ top: 10, right: 12, bottom: 0, left: 4 }}>
            <defs>
              <linearGradient id='softposVolume' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='0%' stopColor='#A1CF70' stopOpacity={0.35} />
                <stop offset='100%' stopColor='#A1CF70' stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray='4 4' stroke='#E5E7EB' />
            <XAxis
              dataKey='label'
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#868686', fontSize: 12 }}
              dy={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#868686', fontSize: 12 }}
              tickFormatter={(value: number) => formatNairaCompact(value)}
              width={64}
            />
            <Tooltip
              formatter={(value) =>
                [formatNaira(Number(value)), 'Volume'] as [string, string]
              }
              labelStyle={{ color: '#0B2545', fontWeight: 600 }}
              contentStyle={{
                borderRadius: 10,
                border: '1px solid #F1F1F1',
                fontSize: 12,
              }}
            />
            <Area
              type='monotone'
              dataKey='totalAmount'
              stroke='#6B8A4B'
              strokeWidth={2.5}
              fill='url(#softposVolume)'
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

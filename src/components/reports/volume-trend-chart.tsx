import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts'
import { type ChartPoint } from './reports.data'

interface VolumeTrendChartProps {
  data: ChartPoint[]
}

export function VolumeTrendChart({ data }: VolumeTrendChartProps) {
  return (
    <div className='rounded-[12px] border border-[#D2D2D266] p-5'>
      <h3 className='text-base font-bold text-foreground'>
        Transaction Volume Trend
      </h3>

      <div className='mt-5 h-[260px] w-full'>
        <ResponsiveContainer width='100%' height='100%'>
          <LineChart
            data={data}
            margin={{ top: 10, right: 12, bottom: 0, left: 4 }}
          >
            <CartesianGrid strokeDasharray='4 4' stroke='#E5E7EB' />
            <XAxis
              dataKey='x'
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#868686', fontSize: 12 }}
              dy={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#868686', fontSize: 12 }}
              domain={[0, 220000]}
              ticks={[0, 55000, 110000, 165000, 220000]}
              width={56}
            />
            <Line
              type='monotone'
              dataKey='value'
              stroke='#4F86E8'
              strokeWidth={3}
              dot={{ r: 5, fill: '#4F86E8', strokeWidth: 0 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

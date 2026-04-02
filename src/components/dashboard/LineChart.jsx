import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts'
import { useFinanceStore } from '../../store/useFinanceStore'
import { formatCurrency } from '../../utils/format'

const SERIES = [
  { key: 'Income',   color: '#10b981', id: 'gI' },
  { key: 'Expenses', color: '#f43f5e', id: 'gE' },
  { key: 'Balance',  color: '#818cf8', id: 'gB' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-2xl overflow-hidden shadow-card-lg"
      style={{ background: 'rgba(10,10,20,0.92)', border: '1px solid rgba(255,255,255,0.1)', minWidth: 170 }}>
      <div className="px-4 pt-3 pb-2 border-b border-white/[0.07]">
        <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{label}</p>
      </div>
      <div className="px-4 py-3 space-y-2">
        {payload.map(p => (
          <div key={p.name} className="flex items-center justify-between gap-5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
              <span className="text-[11px] text-white/50">{p.name}</span>
            </div>
            <span className="text-xs font-bold tabular-nums" style={{ color: p.color }}>
              {formatCurrency(p.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const CustomLegend = ({ payload }) => (
  <div className="flex items-center justify-center gap-6 pt-3">
    {payload?.map(e => (
      <div key={e.value} className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: e.color }} />
        <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">{e.value}</span>
      </div>
    ))}
  </div>
)

export const LineChart = () => {
  const getMonthlyChartData = useFinanceStore(s => s.getMonthlyChartData)
  const data = getMonthlyChartData()

  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 4, left: -10, bottom: 0 }}>
          <defs>
            {SERIES.map(({ id, color }) => (
              <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor={color} stopOpacity={0.22} />
                <stop offset="100%" stopColor={color} stopOpacity={0}    />
              </linearGradient>
            ))}
          </defs>

          <CartesianGrid
            strokeDasharray="3 8"
            stroke="currentColor"
            className="text-slate-100 dark:text-white/[0.05]"
            vertical={false}
          />

          <XAxis
            dataKey="name"
            axisLine={false} tickLine={false} dy={6}
            tick={{ fontSize: 11, fontWeight: 500 }}
            stroke="currentColor"
            className="text-slate-400 dark:text-slate-500"
          />
          <YAxis
            axisLine={false} tickLine={false} width={52}
            tick={{ fontSize: 11, fontWeight: 500 }}
            stroke="currentColor"
            className="text-slate-400 dark:text-slate-500"
            tickFormatter={v => v >= 1000 ? `$${(v/1000).toFixed(0)}k` : `$${v}`}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: 'rgba(139,92,246,0.3)', strokeWidth: 1.5, strokeDasharray: '5 5' }}
          />
          <Legend content={<CustomLegend />} />

          {SERIES.map(({ key, color, id }) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={color}
              strokeWidth={2}
              fill={`url(#${id})`}
              dot={{ r: 3.5, fill: color, strokeWidth: 0 }}
              activeDot={{ r: 5.5, strokeWidth: 2.5, stroke: '#fff', fill: color }}
              animationDuration={1000}
              animationEasing="ease-out"
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default LineChart

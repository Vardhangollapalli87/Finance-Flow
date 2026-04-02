import { PieChart as RePieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { useFinanceStore } from '../../store/useFinanceStore'
import { CATEGORY_COLORS } from '../../data/mockData'
import { formatCurrency } from '../../utils/format'

const RADIAN = Math.PI / 180

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.06) return null
  const r = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      style={{ fontSize: 11, fontWeight: 700, textShadow: '0 1px 2px rgba(0,0,0,.3)' }}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  const total = payload[0]?.payload?.total ?? 0
  const pct = total > 0 ? ((value / total) * 100).toFixed(1) : '–'
  const color = CATEGORY_COLORS[name] || '#94a3b8'
  return (
    <div className="rounded-2xl overflow-hidden shadow-card-lg"
      style={{ background: 'rgba(10,10,20,0.92)', border: '1px solid rgba(255,255,255,0.1)', minWidth: 160 }}>
      <div className="px-4 pt-3 pb-2 border-b border-white/[0.07]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{name}</p>
        </div>
      </div>
      <div className="px-4 py-3 space-y-1">
        <p className="text-sm font-bold tabular-nums" style={{ color }}>{formatCurrency(value)}</p>
        <p className="text-[11px] text-white/40">{pct}% of total spending</p>
      </div>
    </div>
  )
}

const CustomLegend = ({ payload }) => (
  <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 pt-2 max-h-20 overflow-y-auto">
    {payload?.map((entry) => (
      <div key={entry.value} className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: entry.color }} />
        <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{entry.value}</span>
      </div>
    ))}
  </div>
)

// Center label showing total
const CenterLabel = ({ cx, cy, total }) => {
  if (!cx) return null
  return (
    <text textAnchor="middle" dominantBaseline="middle">
      <tspan x={cx} y={cy - 9} fontSize={10} fontWeight={500} fill="currentColor" className="text-gray-400" opacity={0.7}>
        Total Spent
      </tspan>
      <tspan x={cx} y={cy + 11} fontSize={16} fontWeight={800} fill="currentColor" className="text-gray-900 dark:text-gray-100">
        {formatCurrency(total, true)}
      </tspan>
    </text>
  )
}

export const PieChart = () => {
  const getCategoryData = useFinanceStore((s) => s.getCategoryData)
  const rawData = getCategoryData()
  const total = rawData.reduce((s, d) => s + d.value, 0)
  // attach total so tooltip can show %
  const data = rawData.map((d) => ({ ...d, total }))

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RePieChart>
          <Pie
            data={data}
            cx="50%"
            cy="46%"
            innerRadius={62}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
            animationBegin={100}
            animationDuration={800}
            animationEasing="ease-out"
          >
            {data.map((entry) => (
              <Cell
                key={entry.name}
                fill={CATEGORY_COLORS[entry.name] || '#94a3b8'}
                stroke="transparent"
              />
            ))}
          </Pie>

          {/* Center total label injected via customized label */}
          <Pie
            data={[{ value: 1 }]}
            cx="50%"
            cy="46%"
            innerRadius={0}
            outerRadius={0}
            dataKey="value"
            label={({ cx, cy }) => <CenterLabel cx={cx} cy={cy} total={total} />}
            labelLine={false}
            isAnimationActive={false}
          >
            <Cell fill="transparent" stroke="transparent" />
          </Pie>

          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </RePieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PieChart

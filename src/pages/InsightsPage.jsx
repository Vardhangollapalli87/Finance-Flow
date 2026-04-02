import { useFinanceStore } from '../store/useFinanceStore'
import { InsightCard } from '../components/insights/InsightCard'
import { formatCurrency } from '../utils/format'
import { motion } from 'framer-motion'
import {
  Trophy, Target, TrendingUp, TrendingDown, Calendar, PiggyBank, Activity,
  AlertTriangle, CheckCircle, Info, Lightbulb,
} from 'lucide-react'
import { CATEGORY_COLORS } from '../data/mockData'

const Tip = ({ type = 'info', children }) => {
  const styles = {
    good: {
      wrap: 'bg-emerald-500/[0.07] dark:bg-emerald-500/[0.10] border-emerald-500/20 dark:border-emerald-500/15 text-emerald-700 dark:text-emerald-400',
      icon: <CheckCircle size={13} className="flex-shrink-0 mt-0.5" />,
    },
    warn: {
      wrap: 'bg-amber-500/[0.07] dark:bg-amber-500/[0.10] border-amber-500/20 dark:border-amber-500/15 text-amber-700 dark:text-amber-400',
      icon: <AlertTriangle size={13} className="flex-shrink-0 mt-0.5" />,
    },
    info: {
      wrap: 'bg-accent-500/[0.07] dark:bg-accent-500/[0.10] border-accent-500/20 dark:border-accent-500/15 text-accent-700 dark:text-accent-300',
      icon: <Info size={13} className="flex-shrink-0 mt-0.5" />,
    },
  }
  const s = styles[type]
  return (
    <div className={`flex items-start gap-2 text-xs px-3 py-2.5 rounded-xl border mt-3 ${s.wrap}`}>
      {s.icon}
      <span>{children}</span>
    </div>
  )
}

export const InsightsPage = () => {
  const getInsights     = useFinanceStore((s) => s.getInsights)
  const getCategoryData = useFinanceStore((s) => s.getCategoryData)

  const {
    currIncome, currExpense, prevIncome, prevExpense,
    expenseDelta, incomeDelta, savingsRate, totalTransactions,
  } = getInsights()

  const categoryData  = getCategoryData()
  const topCategories = categoryData.slice(0, 5)
  const totalExpenses = categoryData.reduce((s, c) => s + c.value, 0)

  const now           = new Date()
  const monthName     = now.toLocaleString('default', { month: 'long', year: 'numeric' })
  const prevMonthName = new Date(now.getFullYear(), now.getMonth() - 1)
    .toLocaleString('default', { month: 'long' })

  const netCurrent   = currIncome - currExpense
  const expenseRatio = currIncome > 0 ? Math.round((currExpense / currIncome) * 100) : 0

  const topCat       = topCategories[0]
  const topCatPct    = totalExpenses > 0 ? (topCat?.value / totalExpenses) * 100 : 0
  const housingEntry = topCategories.find((c) => c.name === 'Housing')
  const housingShare = housingEntry && totalExpenses > 0 ? (housingEntry.value / totalExpenses) * 100 : 0

  return (
    <div className="space-y-6 max-w-[1400px]">

      <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">Insights</h1>
        <p className="section-subtitle mt-0.5">AI-powered analysis of your financial patterns</p>
      </motion.div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard
          title="This Month Income"
          value={formatCurrency(currIncome)}
          subtitle={`${incomeDelta > 0 ? '↑' : incomeDelta < 0 ? '↓' : '='} ${formatCurrency(prevIncome)} in ${prevMonthName}`}
          delta={incomeDelta}
          icon={TrendingUp}
          theme="emerald"
          index={0}
        />
        <InsightCard
          title="This Month Expenses"
          value={formatCurrency(currExpense)}
          subtitle={`${expenseDelta > 0 ? '↑' : expenseDelta < 0 ? '↓' : '='} ${formatCurrency(prevExpense)} in ${prevMonthName}`}
          delta={expenseDelta}
          icon={TrendingDown}
          theme="rose"
          index={1}
        />
        <InsightCard
          title="All-time Savings Rate"
          value={`${savingsRate}%`}
          subtitle={savingsRate >= 20 ? 'Above 20% target — excellent' : `${(20 - savingsRate).toFixed(1)}% below 20% goal`}
          icon={PiggyBank}
          theme="violet"
          index={2}
        />
        <InsightCard
          title="Total Transactions"
          value={totalTransactions.toString()}
          subtitle="Across all tracked history"
          icon={Activity}
          theme="indigo"
          index={3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Top Categories */}
        <motion.div
          className="card p-5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <div className="flex items-center gap-2.5 mb-5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #d97706 0%, #ea580c 100%)',
                boxShadow: '0 4px 14px -2px rgba(245,158,11,0.30)',
              }}
            >
              <Trophy size={15} className="text-white" />
            </div>
            <div>
              <h3 className="section-title">Top Spending Categories</h3>
              <p className="section-subtitle">Where your money goes</p>
            </div>
          </div>

          <div className="space-y-4">
            {topCategories.map((cat, i) => {
              const pct = totalExpenses > 0 ? (cat.value / totalExpenses) * 100 : 0
              return (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold text-slate-400 dark:text-slate-500 w-4 text-right">{i + 1}</span>
                      <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[cat.name] || '#94a3b8' }} />
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{cat.name}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{formatCurrency(cat.value)}</span>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 ml-1.5 font-medium">{pct.toFixed(1)}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-white/[0.06] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: CATEGORY_COLORS[cat.name] || '#94a3b8' }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.7, delay: 0.1 + i * 0.08, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          {topCat && topCatPct > 35 && (
            <Tip type="warn">
              <strong>{topCat.name}</strong> accounts for {topCatPct.toFixed(0)}% of all spending — that's high. Consider reviewing this category.
            </Tip>
          )}
          {housingShare > 30 && (
            <Tip type="warn">
              Housing at {housingShare.toFixed(0)}% exceeds the recommended 30% rule for healthy budgeting.
            </Tip>
          )}
          {topCat && topCatPct <= 35 && (
            <Tip type="good">
              Spending is well distributed — no single category dominates your budget.
            </Tip>
          )}
        </motion.div>

        {/* Monthly Comparison */}
        <motion.div
          className="card p-5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
        >
          <div className="flex items-center gap-2.5 mb-5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                boxShadow: '0 4px 14px -2px rgba(99,102,241,0.28)',
              }}
            >
              <Calendar size={15} className="text-white" />
            </div>
            <div>
              <h3 className="section-title">Monthly Comparison</h3>
              <p className="section-subtitle">{prevMonthName} vs {monthName}</p>
            </div>
          </div>

          <div className="space-y-5">
            {[
              { label: 'Income',      curr: currIncome,              prev: prevIncome,              color: '#10b981' },
              { label: 'Expenses',    curr: currExpense,             prev: prevExpense,             color: '#f43f5e' },
              { label: 'Net Savings', curr: netCurrent,              prev: prevIncome - prevExpense, color: '#818cf8' },
            ].map(({ label, curr, prev, color }) => {
              const maxVal = Math.max(curr, prev, 1)
              return (
                <div key={label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">{label}</span>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-slate-400 dark:text-slate-500">
                        {prevMonthName}: <span className="font-semibold text-slate-600 dark:text-slate-300">{formatCurrency(prev)}</span>
                      </span>
                      <span style={{ color }} className="font-bold">{formatCurrency(curr)}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 bg-slate-100 dark:bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-slate-200 dark:bg-white/[0.12]"
                        initial={{ width: 0 }}
                        animate={{ width: `${(prev / maxVal) * 100}%` }}
                        transition={{ duration: 0.55, delay: 0.25 }}
                      />
                    </div>
                    <div className="h-2 bg-slate-100 dark:bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(0, (curr / maxVal) * 100)}%` }}
                        transition={{ duration: 0.55, delay: 0.35 }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {expenseDelta > 10 && (
            <Tip type="warn">
              Expenses grew by {expenseDelta}% vs last month. Review discretionary categories to stay on track.
            </Tip>
          )}
          {expenseDelta < -5 && (
            <Tip type="good">
              Expenses dropped {Math.abs(expenseDelta)}% from last month — great spending discipline!
            </Tip>
          )}
          {netCurrent < 0 && (
            <Tip type="warn">
              Net cash flow is negative this month. Aim to keep expenses below income.
            </Tip>
          )}
          {netCurrent > 0 && expenseDelta <= 0 && (
            <Tip type="good">
              Positive cash flow and lower expenses — you're on a great track.
            </Tip>
          )}
        </motion.div>

        {/* Financial Health */}
        <motion.div
          className="card p-5 lg:col-span-2"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2.5 mb-5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #0d9488 0%, #0891b2 100%)',
                boxShadow: '0 4px 14px -2px rgba(20,184,166,0.28)',
              }}
            >
              <Target size={15} className="text-white" />
            </div>
            <div>
              <h3 className="section-title">Financial Health Score</h3>
              <p className="section-subtitle">Based on your transaction history</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: 'Savings Rate',
                value: savingsRate,
                target: 20,
                unit: '%',
                status: savingsRate >= 20 ? 'good' : savingsRate >= 10 ? 'warn' : 'bad',
                tip: savingsRate >= 20
                  ? 'Excellent — above the 20% target'
                  : savingsRate >= 10
                  ? `Save ${(20 - savingsRate).toFixed(0)}% more to hit the 20% goal`
                  : 'Below 10% — try to reduce non-essential spending',
                color: savingsRate >= 20 ? '#10b981' : savingsRate >= 10 ? '#f59e0b' : '#f43f5e',
              },
              {
                label: 'Expense Ratio',
                value: expenseRatio,
                target: 80,
                unit: '%',
                status: expenseRatio <= 80 ? 'good' : 'bad',
                tip: expenseRatio <= 80
                  ? 'Under 80% of income — healthy spending control'
                  : `Spending ${expenseRatio}% of income this month — aim for <80%`,
                color: expenseRatio <= 80 ? '#10b981' : '#f43f5e',
              },
              {
                label: 'Net Cash Flow',
                value: netCurrent,
                target: null,
                unit: '$',
                status: netCurrent >= 0 ? 'good' : 'bad',
                tip: netCurrent >= 0
                  ? 'Positive this month — income exceeds expenses'
                  : 'Negative cash flow — consider cutting back expenses',
                color: netCurrent >= 0 ? '#10b981' : '#f43f5e',
              },
            ].map(({ label, value, target, unit, tip, color, status }) => (
              <div
                key={label}
                className={`rounded-2xl p-4 border transition-colors ${
                  status === 'good'
                    ? 'bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08] border-emerald-500/15 dark:border-emerald-500/20'
                    : status === 'warn'
                    ? 'bg-amber-500/[0.06] dark:bg-amber-500/[0.08] border-amber-500/15 dark:border-amber-500/20'
                    : 'bg-rose-500/[0.06] dark:bg-rose-500/[0.08] border-rose-500/15 dark:border-rose-500/20'
                }`}
              >
                <p className="stat-label">{label}</p>
                <p className="text-[26px] font-extrabold mt-1.5 tabular-nums leading-none" style={{ color }}>
                  {unit === '$' ? formatCurrency(value) : `${value}${unit}`}
                </p>
                {target !== null && (
                  <div className="mt-3 h-1.5 bg-black/5 dark:bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, Math.max(0, (value / target) * 100))}%` }}
                      transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                    />
                  </div>
                )}
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>

          {/* Overall advice */}
          <div className="mt-4 p-4 rounded-xl bg-accent-500/[0.05] dark:bg-accent-500/[0.07] border border-accent-500/15 dark:border-accent-500/20">
            <div className="flex items-start gap-2.5">
              <Lightbulb size={15} className="text-accent-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <span className="font-semibold text-slate-800 dark:text-slate-200">Financial Tip: </span>
                {savingsRate >= 20 && netCurrent > 0
                  ? 'Your financial health looks strong. Consider putting surplus savings into investments or an emergency fund.'
                  : savingsRate < 10
                  ? 'Focus on building a 3–6 month emergency fund first. Even saving 5% of income each month creates a meaningful buffer over time.'
                  : "You're on the right track. Try automating a fixed savings transfer on payday to hit your savings target consistently."}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default InsightsPage
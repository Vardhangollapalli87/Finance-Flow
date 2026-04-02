import { TrendingUp, TrendingDown, PiggyBank, ArrowRight, Sparkles } from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'
import SummaryCard from '../components/dashboard/SummaryCard'
import LineChart from '../components/dashboard/LineChart'
import PieChart from '../components/dashboard/PieChart'
import { formatCurrency, formatDate } from '../utils/format'
import { CATEGORY_COLORS } from '../data/mockData'
import { motion } from 'framer-motion'

/* ── Hero Banner ─────────────────────────────────────────────── */
const HeroBanner = ({ totalBalance, totalIncome, totalExpense, savingsRate }) => {
  const isPositive = totalBalance >= 0

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl noise-overlay"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.21, 1.02, 0.73, 1] }}
      style={{ background: 'linear-gradient(135deg, #5b21b6 0%, #4f46e5 40%, #1d4ed8 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 left-1/4 w-40 h-40 rounded-full bg-blue-400/15 blur-2xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-32 h-32 rounded-full bg-violet-300/10 blur-xl pointer-events-none" />

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }} />

      <div className="relative z-10 p-7 sm:p-9">
        {/* Header row */}
        <div className="flex items-start justify-between mb-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {/* Live indicator */}
              <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              <span className="text-xs font-semibold text-white/55 uppercase tracking-widest">Total Portfolio Balance</span>
            </div>
            <p
              className="text-4xl sm:text-5xl font-black text-white tabular-nums leading-none tracking-tight"
              style={{ textShadow: '0 2px 24px rgba(255,255,255,0.14), 0 0 60px rgba(139,92,246,0.25)' }}
            >
              {formatCurrency(totalBalance)}
            </p>
          </div>
          {/* Status pill */}
          <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${isPositive ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30' : 'bg-rose-500/20 text-rose-200 border border-rose-400/30'}`}>
            {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {isPositive ? 'Positive' : 'Negative'}
          </div>
        </div>

        {/* Divider */}
        <div className="w-16 h-px bg-white/20 my-6" />

        {/* Mini stats row */}
        <div className="flex items-center gap-0 flex-wrap">
          {[
            { label: 'Income',       value: formatCurrency(totalIncome),  color: 'text-emerald-300' },
            { label: 'Expenses',     value: formatCurrency(totalExpense), color: 'text-rose-300'    },
            { label: 'Savings Rate', value: `${savingsRate}%`,            color: 'text-sky-300'     },
          ].map((stat, i) => (
            <div key={stat.label} className="flex items-stretch">
              {i > 0 && <div className="w-px bg-white/15 mx-5 self-stretch" />}
              <div>
                <p className="text-[10px] font-semibold text-white/40 uppercase tracking-widest">{stat.label}</p>
                <p className={`text-lg font-bold tabular-nums mt-0.5 ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

/* ── Recent transaction row ──────────────────────────────────── */
const RecentRow = ({ t, i }) => (
  <motion.div
    className="flex items-center gap-3 px-4 py-2.5 rounded-xl
      hover:bg-black/[0.03] dark:hover:bg-white/[0.03]
      transition-colors duration-150 cursor-default group"
    initial={{ opacity: 0, x: -8 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: i * 0.04 }}
  >
    {/* Color dot */}
    <span className="w-2 h-2 rounded-full flex-shrink-0"
      style={{ background: CATEGORY_COLORS[t.category] || '#94a3b8' }} />

    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{t.description}</p>
      <p className="text-[11px] text-slate-400 dark:text-slate-500">{t.category} · {formatDate(t.date)}</p>
    </div>

    <span className={`text-sm font-bold tabular-nums flex-shrink-0 ${t.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
      {t.type === 'income' ? '+' : '−'}{formatCurrency(t.amount)}
    </span>
  </motion.div>
)

/* ── Page ────────────────────────────────────────────────────── */
export const DashboardPage = () => {
  const getSummary      = useFinanceStore(s => s.getSummary)
  const getInsights     = useFinanceStore(s => s.getInsights)
  const transactions    = useFinanceStore(s => s.transactions)
  const setActivePage   = useFinanceStore(s => s.setActivePage)

  const { totalBalance, totalIncome, totalExpense, savingsRate } = getSummary()
  const { expenseDelta, incomeDelta } = getInsights()

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6)

  return (
    <div className="space-y-6">

      {/* 1. Hero */}
      <HeroBanner
        totalBalance={totalBalance}
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        savingsRate={savingsRate}
      />

      {/* 2. KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          title="Total Income"
          amount={totalIncome}
          icon={TrendingUp}
          theme="emerald"
          trend={incomeDelta}
          trendLabel="vs last month"
          index={0}
        />
        <SummaryCard
          title="Total Expenses"
          amount={totalExpense}
          icon={TrendingDown}
          theme="rose"
          trend={expenseDelta}
          trendLabel="vs last month"
          index={1}
        />
        <SummaryCard
          title="Savings Rate"
          amount={savingsRate}
          displayValue={`${savingsRate}%`}
          icon={PiggyBank}
          theme="indigo"
          trendLabel={`${formatCurrency(totalIncome - totalExpense)} saved overall`}
          index={2}
        />
      </div>

      {/* 3. Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Line chart */}
        <div className="xl:col-span-2 card p-5">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="section-title">6-Month Trend</h3>
              <p className="section-subtitle">Income, expenses &amp; net balance over time</p>
            </div>
          </div>
          <LineChart />
        </div>

        {/* Pie chart */}
        <div className="card p-5">
          <div className="mb-5">
            <h3 className="section-title">Spending Mix</h3>
            <p className="section-subtitle">All-time expense breakdown</p>
          </div>
          <PieChart />
        </div>
      </div>

      {/* 4. Recent Activity */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 divider border-b">
          <div>
            <h3 className="section-title">Recent Activity</h3>
            <p className="section-subtitle">Latest {recent.length} transactions</p>
          </div>
          <button
            className="btn-ghost text-xs gap-1 text-accent-600 dark:text-accent-400"
            onClick={() => setActivePage('transactions')}
          >
            View all
            <ArrowRight size={13} />
          </button>
        </div>
        <div className="py-2 px-2">
          {recent.length === 0
            ? <p className="text-center text-sm text-slate-400 py-10">No transactions yet</p>
            : recent.map((t, i) => <RecentRow key={t.id} t={t} i={i} />)}
        </div>
      </div>
    </div>
  )
}

export default DashboardPage

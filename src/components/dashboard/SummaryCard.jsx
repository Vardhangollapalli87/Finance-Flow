import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { formatCurrency } from '../../utils/format'

// Per-card color config
const THEMES = {
  violet: {
    gradient:  'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
    glow:      'rgba(139,92,246,0.28)',
    ambient:   'radial-gradient(ellipse at top left, rgba(139,92,246,0.12) 0%, transparent 70%)',
    bar:       'linear-gradient(90deg, #8b5cf6, #6366f1)',
  },
  emerald: {
    gradient:  'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
    glow:      'rgba(16,185,129,0.22)',
    ambient:   'radial-gradient(ellipse at top left, rgba(16,185,129,0.10) 0%, transparent 70%)',
    bar:       'linear-gradient(90deg, #10b981, #06b6d4)',
  },
  rose: {
    gradient:  'linear-gradient(135deg, #e11d48 0%, #dc2626 100%)',
    glow:      'rgba(244,63,94,0.22)',
    ambient:   'radial-gradient(ellipse at top left, rgba(244,63,94,0.10) 0%, transparent 70%)',
    bar:       'linear-gradient(90deg, #f43f5e, #ef4444)',
  },
  indigo: {
    gradient:  'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    glow:      'rgba(99,102,241,0.22)',
    ambient:   'radial-gradient(ellipse at top left, rgba(99,102,241,0.10) 0%, transparent 70%)',
    bar:       'linear-gradient(90deg, #6366f1, #8b5cf6)',
  },
}

export const SummaryCard = ({
  title, amount, displayValue,
  icon: Icon, theme = 'violet',
  trend, trendLabel, index = 0,
}) => {
  const t = THEMES[theme] || THEMES.violet
  const isUp   = trend > 0
  const isDown = trend < 0
  const TrendIcon = isUp ? TrendingUp : isDown ? TrendingDown : Minus

  const trendCls = isUp
    ? 'bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
    : isDown
    ? 'bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/20'
    : 'bg-slate-100 dark:bg-white/[0.05] text-slate-500 border-slate-200/50 dark:border-white/[0.06]'

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl cursor-default group card"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.21, 1.02, 0.73, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.22, ease: 'easeOut' } }}
    >
      {/* Ambient glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: t.ambient }}
      />

      {/* Shadow on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        initial={{ boxShadow: '0 1px 4px 0 rgba(0,0,0,0.06)' }}
        whileHover={{ boxShadow: `0 12px 32px -4px ${t.glow}, 0 4px 12px -4px rgba(0,0,0,0.08)` }}
        transition={{ duration: 0.25 }}
      />

      {/* Top gradient bar */}
      <div className="absolute top-0 inset-x-0 h-[2.5px] rounded-t-2xl" style={{ background: t.bar }} />

      <div className="relative p-5">
        {/* Icon + trend */}
        <div className="flex items-start justify-between mb-5">
          <motion.div
            className="w-11 h-11 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0"
            style={{ background: t.gradient, boxShadow: `0 4px 16px -2px ${t.glow}` }}
            whileHover={{ scale: 1.12, rotate: -5 }}
            transition={{ type: 'spring', stiffness: 400, damping: 14 }}
          >
            <Icon size={19} className="text-white" strokeWidth={2} />
          </motion.div>

          {trend !== undefined && (
            <motion.span
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${trendCls}`}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.08 + 0.2, type: 'spring', stiffness: 380 }}
            >
              <TrendIcon size={10} strokeWidth={2.5} />
              {Math.abs(trend)}%
            </motion.span>
          )}
        </div>

        {/* Label */}
        <p className="stat-label mb-1.5">{title}</p>

        {/* Value */}
        <p className="text-[26px] font-black text-slate-900 dark:text-slate-50 tabular-nums leading-none tracking-tight">
          {displayValue ?? formatCurrency(amount)}
        </p>

        {/* Trend label */}
        {trendLabel && (
          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-2">{trendLabel}</p>
        )}
      </div>
    </motion.div>
  )
}

export default SummaryCard

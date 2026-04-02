import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const ICON_THEMES = {
  emerald: {
    gradient: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
    glow:     'rgba(16,185,129,0.22)',
  },
  rose: {
    gradient: 'linear-gradient(135deg, #e11d48 0%, #dc2626 100%)',
    glow:     'rgba(244,63,94,0.22)',
  },
  violet: {
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)',
    glow:     'rgba(139,92,246,0.28)',
  },
  indigo: {
    gradient: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    glow:     'rgba(99,102,241,0.22)',
  },
  amber: {
    gradient: 'linear-gradient(135deg, #d97706 0%, #ea580c 100%)',
    glow:     'rgba(245,158,11,0.22)',
  },
  teal: {
    gradient: 'linear-gradient(135deg, #0d9488 0%, #0891b2 100%)',
    glow:     'rgba(20,184,166,0.22)',
  },
}

export const InsightCard = ({ title, value, subtitle, delta, icon: Icon, theme = 'violet', index = 0 }) => {
  const t = ICON_THEMES[theme] || ICON_THEMES.violet
  const isPositive = delta > 0
  const isNeutral  = delta === 0 || delta === undefined
  const DeltaIcon  = isNeutral ? Minus : isPositive ? TrendingUp : TrendingDown

  const trendCls = isNeutral
    ? 'bg-slate-100 dark:bg-white/[0.05] text-slate-500 border-slate-200/50 dark:border-white/[0.06]'
    : isPositive
    ? 'bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
    : 'bg-rose-500/10 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/20'

  return (
    <motion.div
      className="card p-5 group"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08, ease: [0.21, 1.02, 0.73, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2, ease: 'easeOut' } }}
    >
      <div className="flex items-start justify-between mb-4">
        <motion.div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: t.gradient, boxShadow: `0 4px 14px -2px ${t.glow}` }}
          whileHover={{ scale: 1.1, rotate: -4 }}
          transition={{ type: 'spring', stiffness: 400, damping: 14 }}
        >
          <Icon size={17} className="text-white" strokeWidth={2} />
        </motion.div>

        {delta !== undefined && (
          <motion.span
            className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${trendCls}`}
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.08 + 0.2, type: 'spring', stiffness: 380 }}
          >
            <DeltaIcon size={10} strokeWidth={2.5} />
            {!isNeutral && `${Math.abs(delta)}%`}
          </motion.span>
        )}
      </div>

      <p className="stat-label">{title}</p>
      <p className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">{value}</p>
      {subtitle && <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 leading-relaxed">{subtitle}</p>}
    </motion.div>
  )
}

export default InsightCard

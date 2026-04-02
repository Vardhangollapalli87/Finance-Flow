import { motion } from 'framer-motion'
import { Inbox } from 'lucide-react'

export const EmptyState = ({ title = 'No data', description = '', icon: Icon = Inbox, action }) => (
  <motion.div
    className="flex flex-col items-center justify-center py-16 px-4 text-center"
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="relative mb-4">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-white/[0.06] flex items-center justify-center">
        <Icon size={26} className="text-slate-300 dark:text-slate-600" strokeWidth={1.5} />
      </div>
      {/* subtle outer ring */}
      <div className="absolute inset-0 rounded-2xl border-2 border-slate-100 dark:border-white/[0.06] scale-110 opacity-50 pointer-events-none" />
    </div>
    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300">{title}</h3>
    {description && (
      <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs mt-1.5 text-balance">{description}</p>
    )}
    {action && <div className="mt-4">{action}</div>}
  </motion.div>
)

export default EmptyState

import { LayoutDashboard, ArrowLeftRight, Lightbulb, X } from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight  },
  { id: 'insights',     label: 'Insights',     icon: Lightbulb       },
]

const NavItem = ({ item, isActive, onClick }) => {
  const { icon: Icon, label } = item
  return (
    <button
      onClick={onClick}
      className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
        text-sm font-medium select-none transition-all duration-200 group
        ${isActive
          ? 'text-white dark:text-white'
          : 'text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'}`}
    >
      {/* Active background */}
      {isActive && (
        <motion.div
          layoutId="nav-bg"
          className="absolute inset-0 rounded-xl"
          style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        />
      )}

      {/* Hover background */}
      {!isActive && (
        <span className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/[0.05] dark:group-hover:bg-white/[0.05] transition-colors duration-200" />
      )}

      {/* Icon */}
      <span className={`relative z-10 w-[30px] h-[30px] rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200
        ${isActive
          ? 'bg-white/20 text-white'
          : 'bg-black/[0.04] dark:bg-white/[0.05] text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200'}`}
      >
        <Icon size={15} strokeWidth={isActive ? 2.5 : 2} />
      </span>

      <span className="relative z-10 truncate">{label}</span>

      {/* Active glow */}
      {isActive && (
        <motion.span
          className="relative z-10 ml-auto w-1.5 h-1.5 rounded-full bg-white/60"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
    </button>
  )
}

const SidebarInner = ({ activePage, nav, role }) => (
  <div className="flex flex-col h-full">
    <nav className="flex-1 px-3 py-4 space-y-1">
      {NAV_ITEMS.map((item) => (
        <NavItem
          key={item.id}
          item={item}
          isActive={activePage === item.id}
          onClick={() => nav(item.id)}
        />
      ))}
    </nav>

    {/* Role badge at bottom */}
    <div className="p-3 border-t border-black/[0.05] dark:border-white/[0.05]">
      <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.05]">
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-black text-white flex-shrink-0 ${role === 'admin' ? 'bg-emerald-500' : 'bg-amber-500'}`}>
          {role === 'admin' ? 'A' : 'V'}
        </div>
        <div className="min-w-0 leading-tight">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 capitalize">{role}</p>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">
            {role === 'admin' ? 'Full access' : 'View only'}
          </p>
        </div>
      </div>
      <p className="text-[10px] text-slate-300 dark:text-slate-700 text-center mt-2 font-medium tracking-wider uppercase">
        v1.0.0
      </p>
    </div>
  </div>
)

export const Sidebar = ({ open, onClose }) => {
  const { activePage, setActivePage, role } = useFinanceStore()
  const nav = (id) => { setActivePage(id); onClose() }

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex flex-col w-56 flex-shrink-0 min-h-screen
        bg-white dark:bg-[#0c0d1a]
        border-r border-black/[0.06] dark:border-white/[0.06]">
        <div className="h-[58px]" />
        <SidebarInner activePage={activePage} nav={nav} role={role} />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              className="fixed left-0 top-0 bottom-0 z-50 w-64 flex flex-col lg:hidden
                bg-white dark:bg-[#0c0d1a]
                border-r border-black/[0.06] dark:border-white/[0.06]
                shadow-card-xl"
              initial={{ x: -264 }} animate={{ x: 0 }} exit={{ x: -264 }}
              transition={{ type: 'spring', damping: 28, stiffness: 340 }}
            >
              <div className="flex items-center justify-between h-[58px] px-4 border-b border-black/[0.06] dark:border-white/[0.06]">
                <span className="text-sm font-bold text-slate-900 dark:text-white">Navigation</span>
                <button className="btn-icon" onClick={onClose}><X size={17} /></button>
              </div>
              <div className="flex-1 overflow-y-auto">
                <SidebarInner activePage={activePage} nav={nav} role={role} />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Sidebar

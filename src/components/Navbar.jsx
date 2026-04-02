import { Moon, Sun, ChevronDown, Menu, X, Zap, Shield, Eye } from 'lucide-react'
import { useFinanceStore } from '../store/useFinanceStore'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

const ROLES = [
  { id: 'admin',  label: 'Admin',  desc: 'Full read & write access', Icon: Shield, color: 'text-emerald-500', ring: 'bg-emerald-500' },
  { id: 'viewer', label: 'Viewer', desc: 'Read-only mode',           Icon: Eye,    color: 'text-amber-500',  ring: 'bg-amber-500'  },
]

export const Navbar = ({ sidebarOpen, setSidebarOpen }) => {
  const { darkMode, toggleDarkMode, role, setRole } = useFinanceStore()
  const [roleOpen, setRoleOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) setRoleOpen(false) }
    if (roleOpen) document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [roleOpen])

  const current = ROLES.find(r => r.id === role) || ROLES[0]

  return (
    <header className="sticky top-0 z-40 h-[58px] flex items-center
      bg-white/80 dark:bg-[#07080f]/80
      backdrop-blur-xl
      border-b border-black/[0.06] dark:border-white/[0.06]">

      <div className="flex items-center justify-between w-full px-4 lg:px-6">

        {/* ── Logo ──────────────────────── */}
        <div className="flex items-center gap-3">
          <motion.button
            className="lg:hidden btn-icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            whileTap={{ scale: 0.85 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={sidebarOpen ? 'x' : 'm'}
                initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.14 }}>
                {sidebarOpen ? <X size={19} /> : <Menu size={19} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <div className="flex items-center gap-2.5 select-none">
            {/* Logo mark */}
            <motion.div
              className="relative w-8 h-8 rounded-xl flex items-center justify-center overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 60%, #2563eb 100%)' }}
              whileHover={{ scale: 1.08, rotate: -4, boxShadow: '0 0 22px 4px rgba(124,58,237,0.45)' }}
              transition={{ type: 'spring', stiffness: 400, damping: 14 }}
            >
              <Zap size={15} className="text-white" fill="white" strokeWidth={0} />
              {/* shine */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/15 rounded-t-xl" />
            </motion.div>

            <span className="font-black text-[15px] tracking-tight text-slate-900 dark:text-white">
              Finance<span className="gradient-text-brand">Flow</span>
            </span>
          </div>
        </div>

        {/* ── Right controls ────────────── */}
        <div className="flex items-center gap-1">

          {/* Dark mode */}
          <motion.button
            className="btn-icon relative overflow-hidden w-9 h-9 flex items-center justify-center"
            onClick={toggleDarkMode}
            whileTap={{ scale: 0.85 }}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={darkMode ? 'sun' : 'moon'}
                initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                exit={{ y: 14, opacity: 0 }} transition={{ duration: 0.16 }}>
                {darkMode
                  ? <Sun size={16} className="text-amber-400" />
                  : <Moon size={16} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Divider */}
          <div className="w-px h-4 mx-1 bg-slate-200 dark:bg-white/10" />

          {/* Role switcher */}
          <div className="relative" ref={ref}>
            <button
              onClick={() => setRoleOpen(!roleOpen)}
              className="flex items-center gap-2 h-8 pl-2.5 pr-2 rounded-lg
                bg-black/[0.04] dark:bg-white/[0.05]
                hover:bg-black/[0.07] dark:hover:bg-white/[0.08]
                border border-black/[0.07] dark:border-white/[0.08]
                transition-all duration-200"
            >
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${current.ring}`} />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{current.label}</span>
              <motion.span animate={{ rotate: roleOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={11} className="text-slate-400" />
              </motion.span>
            </button>

            <AnimatePresence>
              {roleOpen && (
                <motion.div
                  className="absolute right-0 mt-2 w-[200px] z-50
                    bg-white dark:bg-surface-900
                    border border-black/[0.07] dark:border-white/[0.08]
                    rounded-2xl shadow-card-lg overflow-hidden"
                  initial={{ opacity: 0, y: -6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.96 }}
                  transition={{ type: 'spring', damping: 24, stiffness: 380 }}
                >
                  <div className="p-1.5 space-y-0.5">
                    {ROLES.map(({ id, label, desc, Icon: RIcon, color }) => {
                      const active = role === id
                      return (
                        <button key={id}
                          onClick={() => { setRole(id); setRoleOpen(false) }}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150
                            ${active
                              ? 'bg-accent-50 dark:bg-accent-500/10'
                              : 'hover:bg-slate-50 dark:hover:bg-white/[0.04]'}`}
                        >
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0
                            ${active
                              ? 'bg-gradient-brand text-white'
                              : 'bg-slate-100 dark:bg-white/[0.06]'}`}
                            style={active ? { background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' } : {}}>
                            <RIcon size={13} className={active ? 'text-white' : color} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className={`text-xs font-semibold ${active ? 'text-accent-700 dark:text-accent-300' : 'text-slate-700 dark:text-slate-200'}`}>
                                {label}
                              </span>
                              {active && (
                                <span className="text-[9px] font-bold uppercase px-1 py-px rounded bg-accent-100 dark:bg-accent-500/20 text-accent-600 dark:text-accent-300">
                                  Active
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 truncate">{desc}</p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                  <div className="px-4 py-2.5 border-t border-black/[0.05] dark:border-white/[0.05]">
                    <p className="text-[11px] text-slate-400 dark:text-slate-500">
                      Switch to test permissions
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar

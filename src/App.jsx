import { useEffect, useState } from 'react'
import { useFinanceStore } from './store/useFinanceStore'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import DashboardPage from './pages/DashboardPage'
import TransactionsPage from './pages/TransactionsPage'
import InsightsPage from './pages/InsightsPage'
import { AnimatePresence, motion } from 'framer-motion'

const PAGES = {
  dashboard: DashboardPage,
  transactions: TransactionsPage,
  insights: InsightsPage,
}

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.21, 1.02, 0.73, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.16, ease: 'easeIn' } },
}

export default function App() {
  const { activePage, initDarkMode, darkMode } = useFinanceStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => { initDarkMode() }, [])

  const PageComponent = PAGES[activePage] || DashboardPage

  return (
    <div className={`min-h-screen flex flex-col relative ${darkMode ? 'dark' : ''}`}
      style={{ backgroundColor: darkMode ? '#07080f' : '#f7f8fc' }}>

      {/* ── Ambient background orbs (dark only) ── */}
      {darkMode && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden>
          <div className="absolute -top-40 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)' }} />
          <div className="absolute top-1/3 -right-40 w-[400px] h-[400px] rounded-full opacity-[0.05]"
            style={{ background: 'radial-gradient(circle, #4f46e5 0%, transparent 70%)' }} />
          <div className="absolute bottom-0 left-1/3 w-[600px] h-[300px] rounded-full opacity-[0.04]"
            style={{ background: 'radial-gradient(circle, #2563eb 0%, transparent 70%)' }} />
        </div>
      )}

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <div className="flex flex-1 min-h-0">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          <main className="flex-1 min-w-0 overflow-y-auto">
            <div className="p-4 lg:p-6 xl:p-8 max-w-[1440px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  variants={pageVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <PageComponent />
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

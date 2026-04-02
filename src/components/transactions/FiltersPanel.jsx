import { Search, X, ArrowUpDown, SlidersHorizontal } from 'lucide-react'
import { useFinanceStore } from '../../store/useFinanceStore'
import { CATEGORIES } from '../../data/mockData'
import { motion, AnimatePresence } from 'framer-motion'

export const FiltersPanel = () => {
  const { filters, setFilter, resetFilters } = useFinanceStore()

  const hasActiveFilters = filters.search || filters.type !== 'all' || filters.category !== 'all'
  const activeCount = [
    filters.search,
    filters.type !== 'all',
    filters.category !== 'all',
  ].filter(Boolean).length

  return (
    <motion.div
      className="card p-3 sm:p-4"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex flex-col sm:flex-row gap-2.5">

        {/* Search */}
        <div className="relative flex-1 min-w-0">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by name or category…"
            className="input pl-8 pr-8"
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
          />
          <AnimatePresence>
            {filters.search && (
              <motion.button
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-colors"
                onClick={() => setFilter('search', '')}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
              >
                <X size={13} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Type filter */}
        <select
          className="input sm:w-[130px] flex-shrink-0"
          value={filters.type}
          onChange={(e) => setFilter('type', e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">↑ Income</option>
          <option value="expense">↓ Expense</option>
        </select>

        {/* Category filter */}
        <select
          className="input sm:w-[162px] flex-shrink-0"
          value={filters.category}
          onChange={(e) => setFilter('category', e.target.value)}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Sort by + direction */}
        <div className="flex gap-2 flex-shrink-0">
          <select
            className="input sm:w-[128px]"
            value={filters.sortBy}
            onChange={(e) => setFilter('sortBy', e.target.value)}
          >
            <option value="date">Date</option>
            <option value="amount">Amount</option>
          </select>
          <motion.button
            className="btn-secondary px-2.5 flex-shrink-0"
            onClick={() => setFilter('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc')}
            title={filters.sortDir === 'asc' ? 'Ascending – click to reverse' : 'Descending – click to reverse'}
            whileTap={{ scale: 0.9 }}
          >
            <motion.span animate={{ rotate: filters.sortDir === 'asc' ? 0 : 180 }} transition={{ duration: 0.2 }}>
              <ArrowUpDown size={14} />
            </motion.span>
          </motion.button>
        </div>

        {/* Active filter badge + clear */}
        <AnimatePresence>
          {hasActiveFilters && (
            <motion.button
              className="btn-secondary text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 flex-shrink-0 gap-1.5"
              onClick={resetFilters}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
            >
              <X size={13} />
              Clear
              <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center leading-none">
                {activeCount}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default FiltersPanel

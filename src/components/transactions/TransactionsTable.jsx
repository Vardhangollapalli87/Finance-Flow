import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Edit2, Trash2, ChevronLeft, ChevronRight, Plus, Download, ArrowLeftRight, AlertTriangle } from 'lucide-react'
import { useFinanceStore } from '../../store/useFinanceStore'
import { CATEGORY_COLORS } from '../../data/mockData'
import { formatCurrency, formatDate, exportToCSV } from '../../utils/format'
import EmptyState from '../ui/EmptyState'
import TransactionModal from './TransactionModal'
import FiltersPanel from './FiltersPanel'

export const TransactionsTable = () => {
  const { role, filters, setFilter, getFilteredTransactions, deleteTransaction } = useFinanceStore()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null) // id of row pending delete

  const all = getFilteredTransactions()
  const total = all.length
  const totalPages = Math.max(1, Math.ceil(total / filters.pageSize))
  const page = Math.min(filters.page, totalPages)
  const paged = all.slice((page - 1) * filters.pageSize, page * filters.pageSize)

  const openAdd = () => { setEditing(null); setModalOpen(true) }
  const openEdit = (t) => { setEditing(t); setModalOpen(true) }

  const handleDelete = (id) => {
    if (confirmDelete === id) {
      deleteTransaction(id)
      setConfirmDelete(null)
    } else {
      setConfirmDelete(id)
      // auto-cancel confirm after 3s
      setTimeout(() => setConfirmDelete((cur) => cur === id ? null : cur), 3000)
    }
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="section-title text-xl">Transactions</h2>
          <p className="section-subtitle">
            {total > 0 ? `${total} records found` : 'No transactions yet'}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <motion.button
            className="btn-secondary"
            onClick={() => exportToCSV(all)}
            whileTap={{ scale: 0.96 }}
            title="Export filtered results to CSV"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Export CSV</span>
          </motion.button>
          {role === 'admin' && (
            <motion.button
              className="btn-primary"
              onClick={openAdd}
              whileTap={{ scale: 0.96 }}
            >
              <Plus size={14} strokeWidth={2.5} />
              <span className="hidden sm:inline">Add Transaction</span>
            </motion.button>
          )}
        </div>
      </div>

      <FiltersPanel />

      {/* Table card */}
      <div className="card overflow-hidden">
        {paged.length === 0 ? (
          <EmptyState
            icon={ArrowLeftRight}
            title="No transactions found"
            description={filters.search || filters.type !== 'all' || filters.category !== 'all'
              ? 'Try broadening your filters to see more results.'
              : 'Add your first transaction to get started.'}
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                {/* Sticky header */}
                <thead className="sticky top-0 z-10 bg-white/95 dark:bg-[#07080f]/95 backdrop-blur-md">
                  <tr className="border-b border-slate-100 dark:border-white/[0.06]">
                    {['Date', 'Description', 'Category', 'Type', 'Amount'].map((h, i) => (
                      <th
                        key={h}
                        className={`px-4 py-3 text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-left
                          ${h === 'Amount' ? 'text-right' : ''}
                          ${h === 'Category' ? 'hidden md:table-cell' : ''}
                          ${h === 'Type' ? 'hidden sm:table-cell' : ''}`}
                      >
                        {h}
                      </th>
                    ))}
                    {role === 'admin' && <th className="px-4 py-3 w-[88px]" />}
                  </tr>
                </thead>

                <tbody>
                  <AnimatePresence initial={false}>
                    {paged.map((t, i) => (
                      <motion.tr
                        key={t.id}
                        className="group border-b border-slate-50 dark:border-white/[0.04] hover:bg-slate-50/80 dark:hover:bg-white/[0.03] transition-colors duration-150"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 12, transition: { duration: 0.18 } }}
                        transition={{ delay: i * 0.025, duration: 0.2 }}
                      >
                        {/* Date */}
                        <td className="px-4 py-3.5 text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap font-medium">
                          {formatDate(t.date)}
                        </td>

                        {/* Description */}
                        <td className="px-4 py-3.5 max-w-[200px]">
                          <span className="font-semibold text-slate-900 dark:text-slate-100 truncate block">
                            {t.description}
                          </span>
                        </td>

                        {/* Category */}
                        <td className="px-4 py-3.5 hidden md:table-cell">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="w-2 h-2 rounded-full flex-shrink-0"
                              style={{ background: CATEGORY_COLORS[t.category] || '#94a3b8' }}
                            />
                            <span className="text-slate-600 dark:text-slate-300 text-xs font-medium">{t.category}</span>
                          </span>
                        </td>

                        {/* Type badge */}
                        <td className="px-4 py-3.5 hidden sm:table-cell">
                          <span className={t.type === 'income' ? 'badge-income' : 'badge-expense'}>
                            {t.type === 'income' ? '↑' : '↓'} {t.type}
                          </span>
                        </td>

                        {/* Amount */}
                        <td className="px-4 py-3.5 text-right">
                          <span className={`font-bold tabular-nums text-sm ${
                            t.type === 'income'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-red-600 dark:text-red-400'
                          }`}>
                            {t.type === 'income' ? '+' : '−'}{formatCurrency(t.amount)}
                          </span>
                        </td>

                        {/* Admin actions */}
                        {role === 'admin' && (
                          <td className="px-3 py-3.5">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                              {confirmDelete === t.id ? (
                                /* Confirm state */
                                <motion.button
                                  className="flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg bg-red-500 hover:bg-red-600 text-white transition-colors"
                                  onClick={() => handleDelete(t.id)}
                                  initial={{ scale: 0.85 }}
                                  animate={{ scale: 1 }}
                                >
                                  <AlertTriangle size={11} />
                                  Confirm
                                </motion.button>
                              ) : (
                                <>
                                  <button
                                    className="p-1.5 rounded-lg hover:bg-accent-500/[0.08] dark:hover:bg-accent-500/[0.12] text-slate-300 dark:text-slate-600 hover:text-accent-600 dark:hover:text-accent-400 transition-all"
                                    onClick={() => openEdit(t)}
                                    title="Edit"
                                  >
                                    <Edit2 size={13} />
                                  </button>
                                  <button
                                    className="p-1.5 rounded-lg hover:bg-rose-500/[0.08] dark:hover:bg-rose-500/[0.12] text-slate-300 dark:text-slate-600 hover:text-rose-500 dark:hover:text-rose-400 transition-all"
                                    onClick={() => handleDelete(t.id)}
                                    title="Delete"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        )}
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-white/[0.06]">
                <p className="text-xs text-slate-400 dark:text-slate-500">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {(page - 1) * filters.pageSize + 1}–{Math.min(page * filters.pageSize, total)}
                  </span>
                  {' '}of {total}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    className="btn-secondary px-2 py-1.5 text-xs disabled:opacity-40"
                    disabled={page <= 1}
                    onClick={() => setFilter('page', page - 1)}
                  >
                    <ChevronLeft size={14} />
                  </button>

                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let p = i + 1
                    if (totalPages > 5) {
                      if (page <= 3) p = i + 1
                      else if (page >= totalPages - 2) p = totalPages - 4 + i
                      else p = page - 2 + i
                    }
                    return (
                      <button
                        key={p}
                        className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all duration-150 ${
                          p === page
                            ? 'bg-accent-600 text-white shadow-sm'
                            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.06]'
                        }`}
                        onClick={() => setFilter('page', p)}
                      >
                        {p}
                      </button>
                    )
                  })}

                  <button
                    className="btn-secondary px-2 py-1.5 text-xs disabled:opacity-40"
                    disabled={page >= totalPages}
                    onClick={() => setFilter('page', page + 1)}
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <TransactionModal open={modalOpen} onClose={() => setModalOpen(false)} editing={editing} />
    </div>
  )
}

export default TransactionsTable

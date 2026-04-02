import { useState, useEffect } from 'react'
import Modal from '../ui/Modal'
import { useFinanceStore } from '../../store/useFinanceStore'
import { CATEGORIES } from '../../data/mockData'
import { generateId } from '../../data/mockData'
import { Check, TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const BLANK = {
  description: '',
  amount: '',
  category: 'Food & Dining',
  type: 'expense',
  date: new Date().toISOString().split('T')[0],
}

const TYPE_CONFIG = [
  {
    id: 'income',
    label: 'Income',
    icon: TrendingUp,
    activeCls: 'text-emerald-700 dark:text-emerald-300',
    activeStyle: {
      background: 'linear-gradient(135deg, rgba(5,150,105,0.09) 0%, rgba(8,145,178,0.06) 100%)',
      borderColor: 'rgba(16,185,129,0.55)',
      boxShadow: '0 0 0 1px rgba(16,185,129,0.25), 0 4px 20px -6px rgba(16,185,129,0.20)',
    },
  },
  {
    id: 'expense',
    label: 'Expense',
    icon: TrendingDown,
    activeCls: 'text-rose-700 dark:text-rose-300',
    activeStyle: {
      background: 'linear-gradient(135deg, rgba(225,29,72,0.09) 0%, rgba(220,38,38,0.06) 100%)',
      borderColor: 'rgba(244,63,94,0.55)',
      boxShadow: '0 0 0 1px rgba(244,63,94,0.25), 0 4px 20px -6px rgba(244,63,94,0.20)',
    },
  },
]

export const TransactionModal = ({ open, onClose, editing }) => {
  const { addTransaction, updateTransaction } = useFinanceStore()
  const [form, setForm] = useState(BLANK)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (editing) setForm({ ...editing, amount: String(editing.amount) })
    else setForm(BLANK)
    setErrors({})
    setSubmitted(false)
  }, [editing, open])

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.description.trim()) e.description = 'Required'
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      e.amount = 'Enter a valid positive amount'
    if (!form.date) e.date = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const data = { ...form, amount: parseFloat(form.amount) }
    if (editing) updateTransaction(editing.id, data)
    else addTransaction({ ...data, id: generateId() })
    setSubmitted(true)
    setTimeout(() => onClose(), 820)
  }

  const isIncome = form.type === 'income'

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? 'Edit Transaction' : 'New Transaction'}
    >
      <AnimatePresence mode="wait">
        {submitted ? (
          /* ── Success state ── */
          <motion.div
            key="success"
            className="flex flex-col items-center justify-center py-10 gap-4"
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          >
            {/* Radial burst icon */}
            <div className="relative flex items-center justify-center w-20 h-20">
              {/* Outer ping ring */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{ background: 'rgba(16,185,129,0.15)' }}
                animate={{ scale: [1, 1.35, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              />
              {/* Middle ring */}
              <motion.div
                className="absolute inset-[6px] rounded-xl"
                style={{ background: 'rgba(16,185,129,0.12)' }}
                animate={{ scale: [1, 1.15, 1], opacity: [0.8, 0.2, 0.8] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              />
              {/* Icon container */}
              <div
                className="relative w-14 h-14 rounded-2xl flex items-center justify-center z-10"
                style={{
                  background: 'linear-gradient(135deg, rgba(5,150,105,0.18) 0%, rgba(8,145,178,0.12) 100%)',
                  boxShadow: '0 0 0 1px rgba(16,185,129,0.35), 0 8px 32px -8px rgba(16,185,129,0.35)',
                }}
              >
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 18, delay: 0.08 }}
                >
                  <Check size={26} className="text-emerald-500 dark:text-emerald-400" strokeWidth={2.5} />
                </motion.div>
              </div>
            </div>

            <div className="text-center">
              <p className="font-bold text-slate-900 dark:text-slate-100 text-base">
                {editing ? 'Transaction Updated' : 'Transaction Added'}
              </p>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Changes saved successfully</p>
            </div>
          </motion.div>
        ) : (
          /* ── Form ── */
          <motion.form
            key="form"
            onSubmit={submit}
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Type selector */}
            <div>
              <label className="label">Transaction Type</label>
              <div className="grid grid-cols-2 gap-2">
                {TYPE_CONFIG.map(({ id, label, icon: TIcon, activeCls, activeStyle }) => {
                  const isActive = form.type === id
                  return (
                    <motion.button
                      key={id}
                      type="button"
                      className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border-2 transition-all duration-200 ${
                        isActive
                          ? activeCls
                          : 'border-slate-200 dark:border-white/[0.10] text-slate-400 dark:text-slate-500 hover:border-slate-300 dark:hover:border-white/[0.18]'
                      }`}
                      style={isActive ? activeStyle : {}}
                      onClick={() => set('type', id)}
                      whileTap={{ scale: 0.97 }}
                      whileHover={!isActive ? { y: -1 } : {}}
                    >
                      <TIcon size={15} strokeWidth={2} />
                      {label}
                    </motion.button>
                  )
                })}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="label">Description</label>
              <input
                className={`input ${errors.description ? 'input-error' : ''}`}
                placeholder="e.g. Monthly Salary, Grocery Run…"
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                autoFocus
              />
              {errors.description && <p className="text-xs text-rose-500 mt-1">{errors.description}</p>}
            </div>

            {/* Amount + Date */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Amount</label>
                <div className="relative">
                  <DollarSign size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    className={`input pl-7 ${errors.amount ? 'input-error' : ''}`}
                    placeholder="0.00"
                    value={form.amount}
                    onChange={(e) => set('amount', e.target.value)}
                  />
                </div>
                {errors.amount && <p className="text-xs text-rose-500 mt-1">{errors.amount}</p>}
              </div>
              <div>
                <label className="label">Date</label>
                <input
                  type="date"
                  className={`input ${errors.date ? 'input-error' : ''}`}
                  value={form.date}
                  onChange={(e) => set('date', e.target.value)}
                />
                {errors.date && <p className="text-xs text-rose-500 mt-1">{errors.date}</p>}
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="label">Category</label>
              <select className="input" value={form.category} onChange={(e) => set('category', e.target.value)}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Live preview strip */}
            <AnimatePresence>
              {form.description && form.amount && (
                <motion.div
                  className="flex items-center justify-between px-4 py-3 rounded-xl"
                  style={{
                    background: isIncome
                      ? 'linear-gradient(135deg, rgba(5,150,105,0.07) 0%, rgba(8,145,178,0.04) 100%)'
                      : 'linear-gradient(135deg, rgba(225,29,72,0.07) 0%, rgba(220,38,38,0.04) 100%)',
                    border: `1px solid ${isIncome ? 'rgba(16,185,129,0.25)' : 'rgba(244,63,94,0.25)'}`,
                    boxShadow: isIncome
                      ? '0 2px 12px -4px rgba(16,185,129,0.15)'
                      : '0 2px 12px -4px rgba(244,63,94,0.15)',
                  }}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate mr-2">
                    {form.description}
                  </span>
                  <span className={`text-sm font-bold tabular-nums flex-shrink-0 ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                    {isIncome ? '+' : '−'}${parseFloat(form.amount || 0).toFixed(2)}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions */}
            <div className="flex gap-3 pt-1">
              <button type="button" className="btn-secondary flex-1 justify-center" onClick={onClose}>
                Cancel
              </button>
              <motion.button
                type="submit"
                className="btn-primary flex-1 justify-center"
                whileTap={{ scale: 0.97 }}
              >
                <Check size={15} strokeWidth={2.5} />
                {editing ? 'Save Changes' : 'Add Transaction'}
              </motion.button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </Modal>
  )
}

export default TransactionModal
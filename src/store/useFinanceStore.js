import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { INITIAL_TRANSACTIONS } from '../data/mockData'

const STORAGE_KEY = 'financeflow_data'

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      // ─── Transactions ───────────────────────────────────────────────
      transactions: INITIAL_TRANSACTIONS,

      addTransaction: (tx) =>
        set((s) => ({ transactions: [tx, ...s.transactions] })),

      updateTransaction: (id, data) =>
        set((s) => ({
          transactions: s.transactions.map((t) =>
            t.id === id ? { ...t, ...data } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((t) => t.id !== id),
        })),

      // ─── Role ────────────────────────────────────────────────────────
      role: 'admin', // 'admin' | 'viewer'
      setRole: (role) => set({ role }),

      // ─── Dark Mode ──────────────────────────────────────────────────
      darkMode: false,
      toggleDarkMode: () => {
        const next = !get().darkMode
        set({ darkMode: next })
        if (next) {
          document.documentElement.classList.add('dark')
        } else {
          document.documentElement.classList.remove('dark')
        }
      },
      initDarkMode: () => {
        if (get().darkMode) {
          document.documentElement.classList.add('dark')
        }
      },

      // ─── Filters ────────────────────────────────────────────────────
      filters: {
        search: '',
        type: 'all', // 'all' | 'income' | 'expense'
        category: 'all',
        sortBy: 'date', // 'date' | 'amount'
        sortDir: 'desc', // 'asc' | 'desc'
        page: 1,
        pageSize: 10,
      },
      setFilter: (key, value) =>
        set((s) => ({
          filters: { ...s.filters, [key]: value, page: key !== 'page' ? 1 : value },
        })),
      resetFilters: () =>
        set((s) => ({
          filters: { ...s.filters, search: '', type: 'all', category: 'all', sortBy: 'date', sortDir: 'desc', page: 1 },
        })),

      // ─── Active Page ─────────────────────────────────────────────────
      activePage: 'dashboard',
      setActivePage: (page) => set({ activePage: page }),

      // ─── Derived: filtered + sorted transactions ─────────────────────
      getFilteredTransactions: () => {
        const { transactions, filters } = get()
        let result = [...transactions]

        if (filters.search) {
          const q = filters.search.toLowerCase()
          result = result.filter(
            (t) =>
              t.description.toLowerCase().includes(q) ||
              t.category.toLowerCase().includes(q)
          )
        }
        if (filters.type !== 'all') {
          result = result.filter((t) => t.type === filters.type)
        }
        if (filters.category !== 'all') {
          result = result.filter((t) => t.category === filters.category)
        }

        result.sort((a, b) => {
          let cmp = 0
          if (filters.sortBy === 'date') {
            cmp = new Date(a.date) - new Date(b.date)
          } else {
            cmp = a.amount - b.amount
          }
          return filters.sortDir === 'asc' ? cmp : -cmp
        })

        return result
      },

      // ─── Derived: chart data (last 6 months) ─────────────────────────
      getMonthlyChartData: () => {
        const { transactions } = get()
        const months = []
        const today = new Date()
        for (let i = 5; i >= 0; i--) {
          const d = new Date(today.getFullYear(), today.getMonth() - i, 1)
          months.push({
            label: d.toLocaleString('default', { month: 'short', year: '2-digit' }),
            year: d.getFullYear(),
            month: d.getMonth(),
            income: 0,
            expense: 0,
          })
        }
        transactions.forEach((t) => {
          const d = new Date(t.date)
          const entry = months.find(
            (m) => m.year === d.getFullYear() && m.month === d.getMonth()
          )
          if (entry) {
            if (t.type === 'income') entry.income += t.amount
            else entry.expense += t.amount
          }
        })
        return months.map((m) => ({
          name: m.label,
          Income: Math.round(m.income),
          Expenses: Math.round(m.expense),
          Balance: Math.round(m.income - m.expense),
        }))
      },

      // ─── Derived: category pie data ───────────────────────────────────
      getCategoryData: () => {
        const { transactions } = get()
        const map = {}
        transactions
          .filter((t) => t.type === 'expense')
          .forEach((t) => {
            map[t.category] = (map[t.category] || 0) + t.amount
          })
        return Object.entries(map)
          .map(([name, value]) => ({ name, value: Math.round(value) }))
          .sort((a, b) => b.value - a.value)
      },

      // ─── Derived: summary stats ───────────────────────────────────────
      getSummary: () => {
        const { transactions } = get()
        const totalIncome = transactions
          .filter((t) => t.type === 'income')
          .reduce((s, t) => s + t.amount, 0)
        const totalExpense = transactions
          .filter((t) => t.type === 'expense')
          .reduce((s, t) => s + t.amount, 0)
        return {
          totalBalance: Math.round(totalIncome - totalExpense),
          totalIncome: Math.round(totalIncome),
          totalExpense: Math.round(totalExpense),
          savingsRate: totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0,
        }
      },

      // ─── Derived: insights ────────────────────────────────────────────
      getInsights: () => {
        const { transactions } = get()
        const today = new Date()
        const currMonth = today.getMonth()
        const currYear = today.getFullYear()
        const prevMonth = currMonth === 0 ? 11 : currMonth - 1
        const prevYear = currMonth === 0 ? currYear - 1 : currYear

        const isMonth = (t, m, y) => {
          const d = new Date(t.date)
          return d.getMonth() === m && d.getFullYear() === y
        }

        const currIncome = transactions.filter((t) => t.type === 'income' && isMonth(t, currMonth, currYear)).reduce((s, t) => s + t.amount, 0)
        const currExpense = transactions.filter((t) => t.type === 'expense' && isMonth(t, currMonth, currYear)).reduce((s, t) => s + t.amount, 0)
        const prevIncome = transactions.filter((t) => t.type === 'income' && isMonth(t, prevMonth, prevYear)).reduce((s, t) => s + t.amount, 0)
        const prevExpense = transactions.filter((t) => t.type === 'expense' && isMonth(t, prevMonth, prevYear)).reduce((s, t) => s + t.amount, 0)

        const catMap = {}
        transactions.filter((t) => t.type === 'expense').forEach((t) => {
          catMap[t.category] = (catMap[t.category] || 0) + t.amount
        })
        const topCategory = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0]

        const expenseDelta = prevExpense > 0 ? ((currExpense - prevExpense) / prevExpense) * 100 : 0
        const incomeDelta = prevIncome > 0 ? ((currIncome - prevIncome) / prevIncome) * 100 : 0

        const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
        const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
        const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0

        return {
          currIncome: Math.round(currIncome),
          currExpense: Math.round(currExpense),
          prevIncome: Math.round(prevIncome),
          prevExpense: Math.round(prevExpense),
          topCategory: topCategory ? { name: topCategory[0], amount: Math.round(topCategory[1]) } : null,
          expenseDelta: Math.round(expenseDelta * 10) / 10,
          incomeDelta: Math.round(incomeDelta * 10) / 10,
          savingsRate: Math.round(savingsRate * 10) / 10,
          totalTransactions: transactions.length,
        }
      },
    }),
    {
      name: STORAGE_KEY,
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        darkMode: s.darkMode,
      }),
    }
  )
)

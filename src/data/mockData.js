export const CATEGORIES = [
  'Housing',
  'Food & Dining',
  'Transportation',
  'Healthcare',
  'Shopping',
  'Entertainment',
  'Education',
  'Utilities',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
]

export const CATEGORY_COLORS = {
  Housing: '#6366f1',
  'Food & Dining': '#f59e0b',
  Transportation: '#3b82f6',
  Healthcare: '#ef4444',
  Shopping: '#ec4899',
  Entertainment: '#8b5cf6',
  Education: '#14b8a6',
  Utilities: '#f97316',
  Salary: '#10b981',
  Freelance: '#06b6d4',
  Investment: '#84cc16',
  Other: '#94a3b8',
}

export const generateId = () => Math.random().toString(36).substr(2, 9)

const today = new Date(2026, 3, 1) // April 1, 2026

const makeDate = (monthsAgo, day) => {
  const d = new Date(today)
  d.setMonth(d.getMonth() - monthsAgo)
  d.setDate(day)
  return d.toISOString().split('T')[0]
}

export const INITIAL_TRANSACTIONS = [
  // April 2026 (current month)
  { id: generateId(), date: makeDate(0, 1), description: 'Monthly Salary', amount: 6500, category: 'Salary', type: 'income' },
  { id: generateId(), date: makeDate(0, 1), description: 'Rent Payment', amount: 1800, category: 'Housing', type: 'expense' },
  { id: generateId(), date: makeDate(0, 2), description: 'Grocery Shopping', amount: 145, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(0, 3), description: 'Netflix Subscription', amount: 18, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: makeDate(0, 4), description: 'Freelance Project - UI Design', amount: 1200, category: 'Freelance', type: 'income' },
  { id: generateId(), date: makeDate(0, 5), description: 'Gas Station', amount: 65, category: 'Transportation', type: 'expense' },
  { id: generateId(), date: makeDate(0, 7), description: 'Restaurant Dinner', amount: 78, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(0, 8), description: 'Electric Bill', amount: 120, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(0, 10), description: 'Amazon Purchase', amount: 234, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: makeDate(0, 12), description: 'Investment Dividend', amount: 320, category: 'Investment', type: 'income' },
  { id: generateId(), date: makeDate(0, 14), description: 'Doctor Visit Copay', amount: 40, category: 'Healthcare', type: 'expense' },
  { id: generateId(), date: makeDate(0, 15), description: 'Gym Membership', amount: 50, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: makeDate(0, 17), description: 'Uber Rides', amount: 32, category: 'Transportation', type: 'expense' },
  { id: generateId(), date: makeDate(0, 19), description: 'Online Course - React Advanced', amount: 89, category: 'Education', type: 'expense' },
  { id: generateId(), date: makeDate(0, 20), description: 'Coffee Shop', amount: 28, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(0, 22), description: 'Internet Bill', amount: 75, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(0, 24), description: 'Freelance Consulting', amount: 800, category: 'Freelance', type: 'income' },
  { id: generateId(), date: makeDate(0, 26), description: 'Pharmacy', amount: 45, category: 'Healthcare', type: 'expense' },
  { id: generateId(), date: makeDate(0, 28), description: 'Book Store', amount: 62, category: 'Shopping', type: 'expense' },

  // March 2026
  { id: generateId(), date: makeDate(1, 1), description: 'Monthly Salary', amount: 6500, category: 'Salary', type: 'income' },
  { id: generateId(), date: makeDate(1, 1), description: 'Rent Payment', amount: 1800, category: 'Housing', type: 'expense' },
  { id: generateId(), date: makeDate(1, 3), description: 'Grocery Shopping', amount: 162, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(1, 5), description: 'Gas Station', amount: 58, category: 'Transportation', type: 'expense' },
  { id: generateId(), date: makeDate(1, 7), description: 'Freelance - Logo Design', amount: 650, category: 'Freelance', type: 'income' },
  { id: generateId(), date: makeDate(1, 10), description: 'Restaurant Lunch', amount: 45, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(1, 12), description: 'Electric Bill', amount: 135, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(1, 14), description: 'Clothing Store', amount: 189, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: makeDate(1, 16), description: 'Spotify Premium', amount: 11, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: makeDate(1, 18), description: 'Investment Dividend', amount: 280, category: 'Investment', type: 'income' },
  { id: generateId(), date: makeDate(1, 20), description: 'Internet Bill', amount: 75, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(1, 22), description: 'Pharmacy', amount: 38, category: 'Healthcare', type: 'expense' },
  { id: generateId(), date: makeDate(1, 24), description: 'Movie Tickets', amount: 36, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: makeDate(1, 26), description: 'Taxi', amount: 28, category: 'Transportation', type: 'expense' },
  { id: generateId(), date: makeDate(1, 28), description: 'Coffee Shop', amount: 22, category: 'Food & Dining', type: 'expense' },

  // February 2026
  { id: generateId(), date: makeDate(2, 1), description: 'Monthly Salary', amount: 6500, category: 'Salary', type: 'income' },
  { id: generateId(), date: makeDate(2, 1), description: 'Rent Payment', amount: 1800, category: 'Housing', type: 'expense' },
  { id: generateId(), date: makeDate(2, 4), description: 'Grocery Shopping', amount: 138, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(2, 6), description: 'Freelance - Web App', amount: 2100, category: 'Freelance', type: 'income' },
  { id: generateId(), date: makeDate(2, 8), description: 'Gas Station', amount: 70, category: 'Transportation', type: 'expense' },
  { id: generateId(), date: makeDate(2, 10), description: 'Electric Bill', amount: 148, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(2, 12), description: 'Valentine Dinner', amount: 120, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(2, 14), description: 'Gift Purchase', amount: 95, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: makeDate(2, 16), description: 'Investment Dividend', amount: 310, category: 'Investment', type: 'income' },
  { id: generateId(), date: makeDate(2, 18), description: 'Internet Bill', amount: 75, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(2, 20), description: 'Gym Membership', amount: 50, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: makeDate(2, 22), description: 'Online Course', amount: 129, category: 'Education', type: 'expense' },
  { id: generateId(), date: makeDate(2, 25), description: 'Pharmacy', amount: 55, category: 'Healthcare', type: 'expense' },

  // January 2026
  { id: generateId(), date: makeDate(3, 1), description: 'Monthly Salary', amount: 6500, category: 'Salary', type: 'income' },
  { id: generateId(), date: makeDate(3, 1), description: 'Rent Payment', amount: 1800, category: 'Housing', type: 'expense' },
  { id: generateId(), date: makeDate(3, 5), description: 'New Year Shopping', amount: 315, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: makeDate(3, 7), description: 'Grocery Shopping', amount: 175, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(3, 10), description: 'Electric Bill', amount: 160, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(3, 12), description: 'Freelance - Mobile App', amount: 1800, category: 'Freelance', type: 'income' },
  { id: generateId(), date: makeDate(3, 15), description: 'Gas Station', amount: 62, category: 'Transportation', type: 'expense' },
  { id: generateId(), date: makeDate(3, 18), description: 'Investment Dividend', amount: 295, category: 'Investment', type: 'income' },
  { id: generateId(), date: makeDate(3, 20), description: 'Internet Bill', amount: 75, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(3, 22), description: 'Restaurant', amount: 88, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(3, 25), description: 'Health Insurance', amount: 200, category: 'Healthcare', type: 'expense' },
  { id: generateId(), date: makeDate(3, 28), description: 'Book Store', amount: 44, category: 'Shopping', type: 'expense' },

  // December 2025
  { id: generateId(), date: makeDate(4, 1), description: 'Monthly Salary', amount: 6500, category: 'Salary', type: 'income' },
  { id: generateId(), date: makeDate(4, 1), description: 'Rent Payment', amount: 1800, category: 'Housing', type: 'expense' },
  { id: generateId(), date: makeDate(4, 5), description: 'Christmas Shopping', amount: 520, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: makeDate(4, 8), description: 'Holiday Dinner', amount: 180, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(4, 10), description: 'Electric Bill', amount: 155, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(4, 12), description: 'Year-end Bonus', amount: 3000, category: 'Salary', type: 'income' },
  { id: generateId(), date: makeDate(4, 15), description: 'Freelance - Branding', amount: 950, category: 'Freelance', type: 'income' },
  { id: generateId(), date: makeDate(4, 18), description: 'Travel Flights', amount: 380, category: 'Transportation', type: 'expense' },
  { id: generateId(), date: makeDate(4, 20), description: 'Hotel Stay', amount: 290, category: 'Entertainment', type: 'expense' },
  { id: generateId(), date: makeDate(4, 22), description: 'Investment Dividend', amount: 340, category: 'Investment', type: 'income' },
  { id: generateId(), date: makeDate(4, 25), description: 'Internet Bill', amount: 75, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(4, 28), description: 'Pharmacy', amount: 42, category: 'Healthcare', type: 'expense' },

  // November 2025
  { id: generateId(), date: makeDate(5, 1), description: 'Monthly Salary', amount: 6200, category: 'Salary', type: 'income' },
  { id: generateId(), date: makeDate(5, 1), description: 'Rent Payment', amount: 1800, category: 'Housing', type: 'expense' },
  { id: generateId(), date: makeDate(5, 5), description: 'Black Friday Deals', amount: 420, category: 'Shopping', type: 'expense' },
  { id: generateId(), date: makeDate(5, 8), description: 'Grocery Shopping', amount: 152, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(5, 10), description: 'Electric Bill', amount: 118, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(5, 14), description: 'Freelance - Dashboard', amount: 1400, category: 'Freelance', type: 'income' },
  { id: generateId(), date: makeDate(5, 18), description: 'Car Maintenance', amount: 220, category: 'Transportation', type: 'expense' },
  { id: generateId(), date: makeDate(5, 20), description: 'Investment Dividend', amount: 260, category: 'Investment', type: 'income' },
  { id: generateId(), date: makeDate(5, 22), description: 'Internet Bill', amount: 75, category: 'Utilities', type: 'expense' },
  { id: generateId(), date: makeDate(5, 25), description: 'Thanksgiving Dinner', amount: 135, category: 'Food & Dining', type: 'expense' },
  { id: generateId(), date: makeDate(5, 28), description: 'Gym Membership', amount: 50, category: 'Entertainment', type: 'expense' },
]

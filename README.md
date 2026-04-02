# FinanceFlow — Smart Finance Dashboard

A production-grade personal finance dashboard built as an internship assignment. Features real-time analytics, role-based access, full CRUD, and a polished fintech SaaS UI.

---

## Features

| Category | Details |
|---|---|
| **Dashboard** | Summary cards (Balance, Income, Expenses, Savings Rate), 6-month line chart, category donut chart |
| **Transactions** | Paginated table, search, filter by type/category, sort by date/amount, add/edit/delete (Admin only) |
| **Insights** | Top spending categories, monthly comparison, financial health indicators (savings rate, expense ratio, cash flow) |
| **Role-Based UI** | Admin (full CRUD) / Viewer (read-only) — switchable from navbar |
| **Dark Mode** | System-aware toggle persisted to localStorage |
| **CSV Export** | One-click export of filtered transactions |
| **Persistence** | All data (transactions, role, theme) persisted via `localStorage` |
| **Animations** | Page transitions, card entrances, progress bars via Framer Motion |
| **Responsive** | Mobile-first layout with collapsible sidebar drawer |

---

## Tech Stack

- **React 18 + Vite** — fast builds, HMR
- **Tailwind CSS v3** — utility-first styling with custom design tokens
- **Recharts** — Line chart (trend) + Pie/Donut chart (categories)
- **Zustand + persist middleware** — centralized state + localStorage sync
- **Framer Motion** — animations and page transitions
- **Lucide React** — consistent icon set

---

## Setup

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build
```

---

## Folder Structure

```
src/
├── components/
│   ├── ui/              # Card, Modal, EmptyState (reusable primitives)
│   ├── dashboard/       # SummaryCard, LineChart, PieChart
│   ├── transactions/    # TransactionsTable, FiltersPanel, TransactionModal
│   ├── insights/        # InsightCard
│   ├── Navbar.jsx       # Dark mode + role switcher
│   └── Sidebar.jsx      # Navigation (desktop + mobile drawer)
├── pages/
│   ├── DashboardPage.jsx
│   ├── TransactionsPage.jsx
│   └── InsightsPage.jsx
├── store/
│   └── useFinanceStore.js   # Single Zustand store with derived selectors
├── data/
│   └── mockData.js          # 80+ realistic transactions across 6 months
└── utils/
    └── format.js            # Currency formatter, date formatter, CSV export
```

---

## Architecture Decisions

### State Management (Zustand)
Single store with `persist` middleware for localStorage sync. All analytics are **derived selectors** (`getSummary`, `getInsights`, `getMonthlyChartData`, `getCategoryData`) — no duplicated state, computed on demand.

### Role-Based UI
Role is stored in Zustand (`admin` | `viewer`). Admin-only actions (Add/Edit/Delete buttons) are conditionally rendered based on `role`. The role switch in the navbar updates state instantly with no page reload.

### Component Architecture
UI primitives (`Card`, `Modal`, `EmptyState`) are fully generic and reused across all sections. Page-level components compose these primitives with domain logic from the store.

### Dark Mode
Dark mode uses Tailwind's `class` strategy. The `toggleDarkMode` action adds/removes `class="dark"` on `<html>` and persists the preference. On app init, `initDarkMode()` restores the saved state before first render.

---

## Requirements Coverage

| Requirement | Implementation |
|---|---|
| Summary cards | `SummaryCard` in `DashboardPage` |
| Line chart | `LineChart` (Recharts) — 6-month income/expense/balance trend |
| Pie/Donut chart | `PieChart` (Recharts) — expense breakdown by category |
| Transactions table | `TransactionsTable` with pagination |
| Search/Filter/Sort | `FiltersPanel` + Zustand filter state |
| Role-based UI | `role` in store, conditional rendering in Navbar + Table |
| Insights | `InsightsPage` with category bars, monthly comparison, health indicators |
| Zustand state | `useFinanceStore.js` — all state centralized |
| Dark mode | `toggleDarkMode` in store + Tailwind `class` strategy |
| localStorage | Zustand `persist` middleware |
| Framer Motion | Page transitions, card stagger, progress bar animations |
| CSV Export | `exportToCSV` util called from TransactionsTable |
| Reusable components | `Card`, `Modal`, `EmptyState`, `SummaryCard`, `InsightCard` |
| README | This file |

import { useMemo, useState } from 'react'
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  PiggyBank,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  CalendarDays,
  CreditCard,
  ShoppingBag,
  Coffee,
  Car,
  Home,
  X,
  Menu
} from 'lucide-react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

type Transaction = {
  id: number
  name: string
  category: string
  date: string
  amount: number
  type: 'income' | 'expense'
}

const initialTransactions: Transaction[] = [
  {
    id: 1,
    name: 'Monthly Salary',
    category: 'Income',
    date: 'Today',
    amount: 65000,
    type: 'income'
  },
  {
    id: 2,
    name: 'Grocery Shopping',
    category: 'Shopping',
    date: 'Today',
    amount: 4500,
    type: 'expense'
  },
  {
    id: 3,
    name: 'Electricity Bill',
    category: 'Utilities',
    date: 'Yesterday',
    amount: 2800,
    type: 'expense'
  },
  {
    id: 4,
    name: 'Freelance Project',
    category: 'Income',
    date: 'Yesterday',
    amount: 20000,
    type: 'income'
  },
  {
    id: 5,
    name: 'Transport',
    category: 'Transport',
    date: 'Nov 25, 2026',
    amount: 1500,
    type: 'expense'
  },
  {
    id: 6,
    name: 'Coffee & Dining',
    category: 'Food',
    date: 'Nov 24, 2026',
    amount: 1200,
    type: 'expense'
  }
]

const chartData = [
  { day: 'Mon', income: 12000, expenses: 4500 },
  { day: 'Tue', income: 15000, expenses: 6200 },
  { day: 'Wed', income: 11000, expenses: 3800 },
  { day: 'Thu', income: 18000, expenses: 7500 },
  { day: 'Fri', income: 14000, expenses: 5100 },
  { day: 'Sat', income: 22000, expenses: 8900 },
  { day: 'Sun', income: 17000, expenses: 4200 }
]

const currencies = {
  KES: { name: 'Kenyan Shilling', symbol: 'KSh', rate: 1 },
  USD: { name: 'US Dollar', symbol: '$', rate: 0.0077 },
  EUR: { name: 'Euro', symbol: '€', rate: 0.0071 },
  GBP: { name: 'British Pound', symbol: '£', rate: 0.0061 },
  JPY: { name: 'Japanese Yen', symbol: '¥', rate: 1.17 },
  CAD: { name: 'Canadian Dollar', symbol: 'C$', rate: 0.0108 },
  AUD: { name: 'Australian Dollar', symbol: 'A$', rate: 0.0118 }
}

type CurrencyCode = keyof typeof currencies

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Transactions', icon: ArrowLeftRight },
  { label: 'Budgets', icon: Wallet },
  { label: 'Savings', icon: PiggyBank },
  { label: 'Analytics', icon: ChartNoAxesCombined }
]

function App() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [currency, setCurrency] = useState<CurrencyCode>('KES')
  const [transactions, setTransactions] = useState(initialTransactions)
  const [modalOpen, setModalOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [transactionType, setTransactionType] =
    useState<'income' | 'expense'>('expense')

  const currentCurrency = currencies[currency]

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('en', {
      maximumFractionDigits: 2
    }).format(value * currentCurrency.rate)
  }

  const totals = useMemo(() => {
    const income = transactions
      .filter(item => item.type === 'income')
      .reduce((sum, item) => sum + item.amount, 0)

    const expenses = transactions
      .filter(item => item.type === 'expense')
      .reduce((sum, item) => sum + item.amount, 0)

    return {
      income,
      expenses,
      balance: income - expenses
    }
  }, [transactions])

  const handleAddTransaction = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const numericAmount = Number(amount)

    if (!description.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      return
    }

    const newTransaction: Transaction = {
      id: Date.now(),
      name: description.trim(),
      category: 'Other',
      date: 'Today',
      amount: numericAmount / currentCurrency.rate,
      type: transactionType
    }

    setTransactions(previous => [newTransaction, ...previous])
    setDescription('')
    setAmount('')
    setModalOpen(false)
  }

  const getTransactionIcon = (category: string) => {
    switch (category) {
      case 'Shopping':
        return ShoppingBag
      case 'Food':
        return Coffee
      case 'Transport':
        return Car
      case 'Utilities':
        return Home
      case 'Income':
        return Wallet
      default:
        return CreditCard
    }
  }

  const selectedNav = navigation.find(item => item.label === activeNav)

  return (
    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>

        <div className="brand">
          <div className="brand-mark">C.</div>
          <span>clearledger<span className="brand-dot">.</span></span>
          <button
            className="mobile-close icon-button"
            onClick={() => setMobileMenu(false)}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="main-navigation" aria-label="Main navigation">
          {navigation.map(item => {
            const Icon = item.icon

            return (
              <button
                key={item.label}
                className={`nav-item ${activeNav === item.label ? 'active' : ''}`}
                onClick={() => {
                  setActiveNav(item.label)
                  setMobileMenu(false)
                }}
                aria-current={activeNav === item.label ? 'page' : undefined}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-divider" />

          <button
            className="nav-item"
            onClick={() => setActiveNav('Settings')}
          >
            <Settings size={19} />
            <span>Settings</span>
          </button>

          <div className="profile-card">
            <div className="avatar">A</div>
            <div className="profile-info">
              <strong>Alex Morgan</strong>
              <span>Personal account</span>
            </div>
            <MoreHorizontal size={19} />
          </div>
        </div>

      </aside>

      {mobileMenu && (
        <button
          className="mobile-overlay"
          onClick={() => setMobileMenu(false)}
          aria-label="Close navigation overlay"
        />
      )}

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* HEADER */}

        <header className="topbar">

          <div className="header-left">
            <button
              className="mobile-menu-button icon-button"
              onClick={() => setMobileMenu(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div className="breadcrumb">
              <span>Workspace</span>
              <span className="breadcrumb-divider">/</span>
              <strong>{activeNav}</strong>
            </div>
          </div>

          <div className="header-actions">

            <label className="search-box">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search..."
                aria-label="Search"
              />
              <kbd>⌘ K</kbd>
            </label>

            <label className="currency-selector">
              <span className="sr-only">Display currency</span>
              <select
                value={currency}
                onChange={event =>
                  setCurrency(event.target.value as CurrencyCode)
                }
              >
                {Object.entries(currencies).map(([code, details]) => (
                  <option key={code} value={code}>
                    {code} — {details.name}
                  </option>
                ))}
              </select>
            </label>

            <button className="notification-button icon-button" aria-label="Notifications">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

          </div>

        </header>

        {/* DASHBOARD */}

        <div className="dashboard-container">

          <section className="welcome-section">
            <div>
              <div className="eyebrow">
                <span className="status-dot" />
                FINANCIAL OVERVIEW
              </div>

              <h1>
                {activeNav === 'Overview'
                  ? 'Good to see you.'
                  : activeNav}
              </h1>

              <p>
                {activeNav === 'Overview'
                  ? 'Here is what is happening with your money.'
                  : `Your ${activeNav.toLowerCase()} workspace.`}
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => setModalOpen(true)}
            >
              <Plus size={18} />
              Add transaction
            </button>
          </section>

          {/* FINANCIAL CARDS */}

          <section className="summary-grid" aria-label="Financial summary">

            <article className="summary-card balance-card">
              <div className="card-top">
                <span>Total balance</span>
                <div className="card-icon red-icon">
                  <Wallet size={19} />
                </div>
              </div>

              <div className="balance-value">
                <span>{currentCurrency.symbol}</span>
                {formatMoney(totals.balance)}
              </div>

              <div className="card-foot">
                <span className="positive-indicator">
                  <ArrowUpRight size={14} />
                  Available balance
                </span>
                <span>Across your records</span>
              </div>
            </article>

            <article className="summary-card">
              <div className="card-top">
                <span>Total income</span>
                <div className="card-icon green-icon">
                  <ArrowDownRight size={19} />
                </div>
              </div>

              <div className="summary-value">
                {currentCurrency.symbol}{formatMoney(totals.income)}
              </div>

              <div className="card-foot">
                <span className="positive-indicator">
                  <ArrowUpRight size={14} />
                  Money received
                </span>
                <span>All records</span>
              </div>
            </article>

            <article className="summary-card">
              <div className="card-top">
                <span>Total expenses</span>
                <div className="card-icon orange-icon">
                  <ArrowUpRight size={19} />
                </div>
              </div>

              <div className="summary-value">
                {currentCurrency.symbol}{formatMoney(totals.expenses)}
              </div>

              <div className="card-foot">
                <span className="expense-indicator">
                  <ArrowDownRight size={14} />
                  Money spent
                </span>
                <span>All records</span>
              </div>
            </article>

          </section>

          {/* CHART AND BUDGET */}

          <section className="analytics-grid">

            <article className="panel spending-panel">

              <div className="panel-header">
                <div>
                  <h2>Financial activity</h2>
                  <p>Your weekly income and expenses</p>
                </div>

                <button className="period-selector">
                  <CalendarDays size={15} />
                  This week
                </button>
              </div>

              <div className="chart-legend">
                <span>
                  <i className="legend-income" />
                  Income
                </span>
                <span>
                  <i className="legend-expense" />
                  Expenses
                </span>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 8, left: -18, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#e11d48" stopOpacity={0.22} />
                        <stop offset="95%" stopColor="#e11d48" stopOpacity={0} />
                      </linearGradient>

                      <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#64748b" stopOpacity={0.17} />
                        <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#292932"
                      strokeDasharray="4 5"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="day"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#858592', fontSize: 12 }}
                      dy={10}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#858592', fontSize: 11 }}
                      tickFormatter={value => `${Math.round(value / 1000)}k`}
                    />

                    <Tooltip
                      contentStyle={{
                        background: '#18181f',
                        border: '1px solid #33333d',
                        borderRadius: '10px',
                        color: '#fff'
                      }}
                      formatter={(value) => [
                        `${currentCurrency.symbol}${formatMoney(Number(value))}`,
                        'Amount'
                      ]}
                    />

                    <Area
                      type="monotone"
                      dataKey="income"
                      stroke="#e11d48"
                      strokeWidth={2.5}
                      fill="url(#incomeGradient)"
                    />

                    <Area
                      type="monotone"
                      dataKey="expenses"
                      stroke="#64748b"
                      strokeWidth={2}
                      fill="url(#expenseGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

            </article>

            <article className="panel budget-panel">

              <div className="panel-header">
                <div>
                  <h2>Monthly budget</h2>
                  <p>Your spending overview</p>
                </div>

                <MoreHorizontal size={20} className="muted-icon" />
              </div>

              <div className="budget-amount">
                <span>{currentCurrency.symbol}</span>
                {formatMoney(32650)}
              </div>

              <p className="budget-caption">
                of {currentCurrency.symbol}{formatMoney(50000)} monthly budget
              </p>

              <div
                className="budget-progress"
                role="progressbar"
                aria-label="Monthly budget used"
                aria-valuenow={65}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="budget-progress-fill" />
              </div>

              <div className="budget-labels">
                <span>65% used</span>
                <span>35% remaining</span>
              </div>

              <div className="budget-divider" />

              <div className="budget-remaining">
                <div className="remaining-icon">
                  <PiggyBank size={19} />
                </div>

                <div>
                  <span>Remaining budget</span>
                  <strong>
                    {currentCurrency.symbol}{formatMoney(17350)}
                  </strong>
                </div>
              </div>

            </article>

          </section>

          {/* TRANSACTIONS */}

          <section className="panel transactions-panel">

            <div className="panel-header">
              <div>
                <h2>Recent transactions</h2>
                <p>Your latest financial activity</p>
              </div>

              <button
                className="text-button"
                onClick={() => setActiveNav('Transactions')}
              >
                View all <ArrowUpRight size={15} />
              </button>
            </div>

            <div className="transaction-table">

              <div className="transaction-heading">
                <span>TRANSACTION</span>
                <span>CATEGORY</span>
                <span>DATE</span>
                <span>AMOUNT</span>
              </div>

              {transactions.slice(0, 6).map(transaction => {
                const Icon = getTransactionIcon(transaction.category)

                return (
                  <div className="transaction-row" key={transaction.id}>

                    <div className="transaction-name">
                      <div className={`transaction-icon ${transaction.type}`}>
                        <Icon size={18} />
                      </div>

                      <div>
                        <strong>{transaction.name}</strong>
                        <span>
                          {transaction.type === 'income' ? 'Received' : 'Payment'}
                        </span>
                      </div>
                    </div>

                    <span className="transaction-category">
                      {transaction.category}
                    </span>

                    <span className="transaction-date">
                      {transaction.date}
                    </span>

                    <strong className={`transaction-amount ${transaction.type}`}>
                      {transaction.type === 'income' ? '+' : '-'}
                      {currentCurrency.symbol}{formatMoney(transaction.amount)}
                    </strong>

                  </div>
                )
              })}

              {transactions.length === 0 && (
                <p className="empty-state">No transactions recorded yet.</p>
              )}

            </div>

          </section>

          <footer className="dashboard-footer">
            <span>© 2026 ClearLedger</span>
            <span>Built for clarity. Designed for everyone.</span>
            <span className="footer-status">
              <i /> Early development
            </span>
          </footer>

        </div>

      </main>

      {/* ADD TRANSACTION MODAL */}

      {modalOpen && (
        <div className="modal-overlay">
          <form
            className="transaction-modal"
            onSubmit={handleAddTransaction}
          >
            <div className="modal-header">
              <div>
                <span className="eyebrow">FINANCIAL RECORD</span>
                <h2>New transaction</h2>
              </div>

              <button
                type="button"
                className="icon-button"
                onClick={() => setModalOpen(false)}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <label className="form-label">
              Description
              <input
                type="text"
                value={description}
                onChange={event => setDescription(event.target.value)}
                placeholder="e.g. Grocery shopping"
                required
              />
            </label>

            <label className="form-label">
              Amount ({currency})
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={event => setAmount(event.target.value)}
                placeholder="0.00"
                required
              />
            </label>

            <label className="form-label">
              Transaction type
              <select
                value={transactionType}
                onChange={event =>
                  setTransactionType(event.target.value as 'income' | 'expense')
                }
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </label>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </button>

              <button type="submit" className="primary-button">
                <Plus size={17} />
                Save transaction
              </button>
            </div>

            <p className="modal-note">
              Demo data is stored only in the current application session.
            </p>
          </form>
        </div>
      )}

    </div>
  )
}

export default App

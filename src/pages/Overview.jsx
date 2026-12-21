// Monthly overview: balance, income and expense of the selected month,
// budget alerts, where the money went (donut chart) and the latest transactions.
import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import BudgetBar from '../components/BudgetBar'
import ExpenseChart from '../components/ExpenseChart'
import MonthSelector from '../components/MonthSelector'
import TransactionList from '../components/TransactionList'
import { setMonthlyLimit } from '../services/categoryService'
import { addTransactions } from '../services/transactionService'
import { calculateBudgets, getBudgetAlerts } from '../utils/budget'
import { createDemoTransactions, DEMO_BUDGETS } from '../utils/demoData'
import { formatMoney, toDateString } from '../utils/format'
import { calculateTotals, filterByMonth, getMonthKey, sumExpensesByCategory } from '../utils/transactions'

function Overview() {
  const { user } = useAuth()
  const { categories, transactions } = useData()
  const { language, t } = useLanguage()
  const [monthKey, setMonthKey] = useState(() => getMonthKey(toDateString(new Date())))
  const [addingDemo, setAddingDemo] = useState(false)

  const monthTransactions = filterByMonth(transactions, monthKey)
  const totals = calculateTotals(monthTransactions)
  const allTimeBalance = calculateTotals(transactions).balance
  const expenses = sumExpensesByCategory(monthTransactions)
  const budgetAlerts = getBudgetAlerts(calculateBudgets(categories, monthTransactions))

  async function handleAddDemoData() {
    setAddingDemo(true)
    await addTransactions(user.uid, createDemoTransactions(new Date(), language))
    // Also set a few monthly limits, so the budget alerts can be shown
    for (const [categoryId, limit] of Object.entries(DEMO_BUDGETS)) {
      await setMonthlyLimit(user.uid, categoryId, limit)
    }
    setAddingDemo(false)
  }

  return (
    <>
      <MonthSelector monthKey={monthKey} onChange={setMonthKey} />

      {/* Balance of the month: the most important number on the screen */}
      <section className="balance">
        <p className="balance-label">{t('monthBalance')}</p>
        <p className={`balance-amount amount ${totals.balance < 0 ? 'expense' : ''}`}>
          {formatMoney(totals.balance, language)}
        </p>
        <p className="balance-all-time">
          {t('allTimeBalance')}: <span className="amount">{formatMoney(allTimeBalance, language)}</span>
        </p>

        <div className="totals">
          <div>
            <p className="totals-label">{t('income')}</p>
            <p className="amount income">{formatMoney(totals.income, language)}</p>
          </div>
          <div>
            <p className="totals-label">{t('expense')}</p>
            <p className="amount expense">{formatMoney(totals.expense, language)}</p>
          </div>
        </div>

        <div className="quick-actions">
          <Link to="/transactions/new?type=income" className="button button-secondary">
            + {t('addIncome')}
          </Link>
          <Link to="/transactions/new?type=expense" className="button">
            + {t('addExpense')}
          </Link>
        </div>
      </section>

      {/* Empty account: offer sample data for a quick demo */}
      {transactions.length === 0 && (
        <section className="section empty-state">
          <h2>{t('emptyTitle')}</h2>
          <p>{t('emptyText')}</p>
          <button type="button" className="button button-secondary" onClick={handleAddDemoData} disabled={addingDemo}>
            {addingDemo ? t('loading') : t('addDemoData')}
          </button>
        </section>
      )}

      {/* Categories at 80% of their limit or over it */}
      {budgetAlerts.length > 0 && (
        <section className="section budget-alerts">
          <div className="section-header">
            <h2>{t('budgetAlerts')}</h2>
            <Link to="/budget">{t('navBudget')}</Link>
          </div>
          <ul className="budget-list">
            {budgetAlerts.map((budget) => (
              <li key={budget.category.id}>
                <div className="budget-item-header">
                  <span className="category-dot" style={{ background: budget.category.color }} />
                  <span className="budget-name">{budget.category.name}</span>
                </div>
                <BudgetBar budget={budget} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {expenses.length > 0 && (
        <section className="section">
          <h2>{t('whereMoneyWent')}</h2>
          <ExpenseChart expenses={expenses} categories={categories} totalExpense={totals.expense} />
        </section>
      )}

      {monthTransactions.length > 0 && (
        <section className="section">
          <div className="section-header">
            <h2>{t('latestTransactions')}</h2>
            <Link to="/transactions">{t('seeAll')}</Link>
          </div>
          <TransactionList transactions={monthTransactions.slice(0, 5)} categories={categories} />
        </section>
      )}

      {transactions.length > 0 && monthTransactions.length === 0 && (
        <p className="page-message">{t('noTransactionsThisMonth')}</p>
      )}
    </>
  )
}

export default Overview

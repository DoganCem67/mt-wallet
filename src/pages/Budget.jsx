// Monthly budget: a spending limit for each expense category and how much of it is used.
import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import BudgetBar from '../components/BudgetBar'
import LimitEditor from '../components/LimitEditor'
import MonthSelector from '../components/MonthSelector'
import { calculateBudgets } from '../utils/budget'
import { formatMoney, toDateString } from '../utils/format'
import { filterByMonth, getMonthKey, sumExpensesByCategory } from '../utils/transactions'

function Budget() {
  const { categories, transactions } = useData()
  const { language, t } = useLanguage()
  const [monthKey, setMonthKey] = useState(() => getMonthKey(toDateString(new Date())))
  const [editingId, setEditingId] = useState(null) // id of the category whose limit is being edited

  const monthTransactions = filterByMonth(transactions, monthKey)
  const budgets = calculateBudgets(categories, monthTransactions)
  const totalLimit = budgets.reduce((sum, budget) => sum + budget.limit, 0)
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0)

  // Expense categories without a limit, with what was spent in them this month
  const spentByCategory = sumExpensesByCategory(monthTransactions)
  const categoriesWithoutLimit = categories.filter((category) => category.type === 'expense' && !category.monthlyLimit)

  function spentIn(categoryId) {
    const found = spentByCategory.find((item) => item.categoryId === categoryId)
    return found ? found.total : 0
  }

  return (
    <>
      <h1>{t('budgetTitle')}</h1>
      <MonthSelector monthKey={monthKey} onChange={setMonthKey} />

      {budgets.length > 0 ? (
        <section className="balance">
          <p className="balance-label">{t('budgetRemaining')}</p>
          <p className={`balance-amount amount ${totalSpent > totalLimit ? 'expense' : ''}`}>
            {formatMoney(totalLimit - totalSpent, language)}
          </p>
          <p className="balance-all-time">
            {t('budgetTotal')
              .replace('{spent}', formatMoney(totalSpent, language))
              .replace('{limit}', formatMoney(totalLimit, language))}
          </p>
        </section>
      ) : (
        <section className="section empty-state">
          <h2>{t('budgetEmptyTitle')}</h2>
          <p>{t('budgetEmptyText')}</p>
        </section>
      )}

      {budgets.length > 0 && (
        <section className="section">
          <h2>{t('budgetLimits')}</h2>
          <ul className="budget-list">
            {budgets.map((budget) => (
              <li key={budget.category.id}>
                <div className="budget-item-header">
                  <span className="category-dot" style={{ background: budget.category.color }} />
                  <span className="budget-name">{budget.category.name}</span>
                  <button type="button" className="link-button" onClick={() => setEditingId(budget.category.id)}>
                    {t('editLimit')}
                  </button>
                </div>
                {editingId === budget.category.id ? (
                  <LimitEditor category={budget.category} onClose={() => setEditingId(null)} />
                ) : (
                  <BudgetBar budget={budget} />
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {categoriesWithoutLimit.length > 0 && (
        <section className="section">
          <h2>{t('noLimitCategories')}</h2>
          <ul className="budget-list">
            {categoriesWithoutLimit.map((category) => (
              <li key={category.id}>
                <div className="budget-item-header">
                  <span className="category-dot" style={{ background: category.color }} />
                  <span className="budget-name">{category.name}</span>
                  <span className="amount budget-spent">{formatMoney(spentIn(category.id), language)}</span>
                  <button type="button" className="link-button" onClick={() => setEditingId(category.id)}>
                    {t('setLimit')}
                  </button>
                </div>
                {editingId === category.id && <LimitEditor category={category} onClose={() => setEditingId(null)} />}
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

export default Budget

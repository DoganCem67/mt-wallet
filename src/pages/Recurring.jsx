// Fixed income and expenses that repeat every month (rent, scholarship, subscriptions...).
// Their transactions are added automatically on their day (see DataContext).
import { Link } from 'react-router'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import RecurringList from '../components/RecurringList'
import { formatMoney } from '../utils/format'
import { calculateRecurringTotals } from '../utils/recurring'

function Recurring() {
  const { categories, recurringItems } = useData()
  const { language, t } = useLanguage()

  const totals = calculateRecurringTotals(recurringItems)
  // Sorted by day of the month, so the list reads like a calendar
  const sortedItems = [...recurringItems].sort((a, b) => a.dayOfMonth - b.dayOfMonth)
  const incomeItems = sortedItems.filter((item) => item.type === 'income')
  const expenseItems = sortedItems.filter((item) => item.type === 'expense')

  return (
    <>
      <div className="section-header">
        <h1>{t('recurringTitle')}</h1>
        <Link to="/recurring/new" className="button">
          + {t('navAdd')}
        </Link>
      </div>
      <p className="page-intro">{t('recurringIntro')}</p>

      {/* What is left every month after all fixed income and expenses */}
      <section className="balance">
        <p className="balance-label">{t('leftAfterFixed')}</p>
        <p className={`balance-amount amount ${totals.left < 0 ? 'expense' : ''}`}>
          {formatMoney(totals.left, language)}
        </p>
        <div className="totals">
          <div>
            <p className="totals-label">{t('fixedIncome')}</p>
            <p className="amount income">{formatMoney(totals.income, language)}</p>
          </div>
          <div>
            <p className="totals-label">{t('fixedExpense')}</p>
            <p className="amount expense">{formatMoney(totals.expense, language)}</p>
          </div>
        </div>
      </section>

      {recurringItems.length === 0 && (
        <section className="section empty-state">
          <h2>{t('recurringEmptyTitle')}</h2>
          <p>{t('recurringEmptyText')}</p>
          <Link to="/recurring/new" className="button button-secondary">
            + {t('newRecurring')}
          </Link>
        </section>
      )}

      {incomeItems.length > 0 && (
        <section className="section">
          <h2>{t('fixedIncomeList')}</h2>
          <RecurringList items={incomeItems} categories={categories} />
        </section>
      )}

      {expenseItems.length > 0 && (
        <section className="section">
          <h2>{t('fixedExpenseList')}</h2>
          <RecurringList items={expenseItems} categories={categories} />
        </section>
      )}
    </>
  )
}

export default Recurring

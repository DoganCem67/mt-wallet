// A list of fixed items. Clicking one opens its edit form.
import { Link } from 'react-router'
import { useLanguage } from '../context/LanguageContext'
import { formatDate, formatMoney } from '../utils/format'
import { getNextDate } from '../utils/recurring'

function RecurringList({ items, categories }) {
  const { language, t } = useLanguage()

  return (
    <ul className="transaction-list">
      {items.map((item) => {
        const category = categories.find((categoryItem) => categoryItem.id === item.categoryId)
        return (
          <li key={item.id}>
            <Link to={`/recurring/${item.id}`} className="transaction-row">
              <span className="category-dot" style={{ background: category?.color }} />
              <span className="transaction-text">
                <span className="transaction-title">{item.note || (category ? category.name : t('unknownCategory'))}</span>
                <span className="transaction-meta can-wrap">
                  {t('everyMonthOnDay').replace('{day}', item.dayOfMonth)} · {t('next')}:{' '}
                  {formatDate(getNextDate(item), language)}
                </span>
              </span>
              <span className={`amount ${item.type}`}>{formatMoney(item.amount, language)}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export default RecurringList

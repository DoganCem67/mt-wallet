// One line in a transaction list. Clicking it opens the edit form.
import { Link } from 'react-router'
import { useLanguage } from '../context/LanguageContext'
import { formatDate, formatMoney } from '../utils/format'

function TransactionRow({ transaction, category }) {
  const { language, t } = useLanguage()
  const sign = transaction.type === 'income' ? '+' : '−'

  return (
    <li>
      <Link to={`/transactions/${transaction.id}`} className="transaction-row">
        <span className="category-dot" style={{ background: category?.color }} />
        <span className="transaction-text">
          <span className="transaction-title">
            {category ? category.name : t('unknownCategory')}
            {/* Added automatically by a fixed item */}
            {transaction.recurringId && <span className="badge">{t('fixedBadge')}</span>}
          </span>
          <span className="transaction-meta">
            {formatDate(transaction.date, language)}
            {transaction.note && ` · ${transaction.note}`}
          </span>
        </span>
        <span className={`amount ${transaction.type}`}>
          {sign}
          {formatMoney(transaction.amount, language)}
        </span>
      </Link>
    </li>
  )
}

export default TransactionRow

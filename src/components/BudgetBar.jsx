// Progress bar for one budget: green below 80%, yellow from 80%, red over the limit.
import { useLanguage } from '../context/LanguageContext'
import { formatMoney } from '../utils/format'

function BudgetBar({ budget }) {
  const { language, t } = useLanguage()
  const { spent, limit, percent, level } = budget

  let status = t('budgetLeft').replace('{amount}', formatMoney(limit - spent, language))
  if (level === 'over') {
    status = t('budgetOver').replace('{amount}', formatMoney(spent - limit, language))
  } else if (level === 'warning') {
    status = t('budgetNearLimit')
  }

  return (
    <div className={`budget-bar level-${level}`}>
      <div className="budget-bar-numbers">
        <span className="amount">
          {formatMoney(spent, language)} / {formatMoney(limit, language)}
        </span>
        <span className="budget-percent">{percent}%</span>
      </div>
      {/* The bar never grows wider than 100% */}
      <div className="budget-track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="budget-fill" style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>
      <p className="budget-status">{status}</p>
    </div>
  )
}

export default BudgetBar

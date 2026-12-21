// "‹ December 2026 ›" control for moving between months.
import { useLanguage } from '../context/LanguageContext'
import { addMonths, formatMonth } from '../utils/format'

function MonthSelector({ monthKey, onChange }) {
  const { language, t } = useLanguage()

  return (
    <div className="month-selector">
      <button type="button" onClick={() => onChange(addMonths(monthKey, -1))} aria-label={t('previousMonth')}>
        ‹
      </button>
      <span>{formatMonth(monthKey, language)}</span>
      <button type="button" onClick={() => onChange(addMonths(monthKey, 1))} aria-label={t('nextMonth')}>
        ›
      </button>
    </div>
  )
}

export default MonthSelector

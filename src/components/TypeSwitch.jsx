// Expense / income switch used in the forms.
import { useLanguage } from '../context/LanguageContext'

function TypeSwitch({ value, onChange }) {
  const { t } = useLanguage()

  return (
    <div className="type-switch" role="group" aria-label={t('type')}>
      <button
        type="button"
        className={value === 'expense' ? 'selected expense' : ''}
        aria-pressed={value === 'expense'}
        onClick={() => onChange('expense')}
      >
        {t('expense')}
      </button>
      <button
        type="button"
        className={value === 'income' ? 'selected income' : ''}
        aria-pressed={value === 'income'}
        onClick={() => onChange('income')}
      >
        {t('income')}
      </button>
    </div>
  )
}

export default TypeSwitch

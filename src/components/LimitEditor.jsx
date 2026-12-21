// Small inline form to set or change the monthly limit of a category.
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { setMonthlyLimit } from '../services/categoryService'
import { parseAmount } from '../utils/validation'

function LimitEditor({ category, onClose }) {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [value, setValue] = useState(category.monthlyLimit ? String(category.monthlyLimit) : '')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    // An empty field removes the limit
    const limit = value.trim() === '' ? 0 : parseAmount(value)
    if (Number.isNaN(limit) || limit < 0) {
      setError(t('errorLimit'))
      return
    }
    await setMonthlyLimit(user.uid, category.id, limit)
    onClose()
  }

  return (
    <form className="limit-editor" onSubmit={handleSubmit}>
      <label htmlFor={`limit-${category.id}`}>{t('monthlyLimit')} (₺)</label>
      <div className="limit-editor-row">
        <input
          id={`limit-${category.id}`}
          type="text"
          inputMode="decimal"
          placeholder={t('noLimitPlaceholder')}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          autoFocus
        />
        <button type="submit" className="button">
          {t('save')}
        </button>
        <button type="button" className="button button-secondary" onClick={onClose}>
          {t('cancel')}
        </button>
      </div>
      {error && <p className="error-text">{error}</p>}
    </form>
  )
}

export default LimitEditor

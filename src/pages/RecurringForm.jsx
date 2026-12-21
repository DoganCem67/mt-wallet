// Add a fixed item (/recurring/new) or edit/delete one (/recurring/:id).
import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import CategoryPicker from '../components/CategoryPicker'
import TypeSwitch from '../components/TypeSwitch'
import { addRecurring, deleteRecurring, updateRecurring } from '../services/recurringService'
import { addMonths, toDateString } from '../utils/format'
import { getMonthKey } from '../utils/transactions'
import { parseAmount, validateRecurring } from '../utils/validation'

// Day choices 1-28: every month has these days (February has only 28).
const DAYS = Array.from({ length: 28 }, (_, index) => index + 1)

function RecurringForm() {
  const { id } = useParams() // undefined when adding a new item
  const navigate = useNavigate()
  const { user } = useAuth()
  const { categories, recurringItems } = useData()
  const { t } = useLanguage()

  const existing = recurringItems.find((item) => item.id === id)

  const [form, setForm] = useState(() => ({
    type: existing ? existing.type : 'expense',
    amount: existing ? String(existing.amount) : '',
    categoryId: existing ? existing.categoryId : '',
    dayOfMonth: existing ? String(existing.dayOfMonth) : '1',
    note: existing ? existing.note : '',
  }))
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  if (id && !existing) {
    return <Navigate to="/recurring" replace />
  }

  const categoriesOfType = categories.filter((category) => category.type === form.type)

  function updateField(field, value) {
    setForm({ ...form, [field]: value })
    setErrors({ ...errors, [field]: undefined })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validateRecurring(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }

    const item = {
      type: form.type,
      amount: parseAmount(form.amount),
      categoryId: form.categoryId,
      dayOfMonth: Number(form.dayOfMonth),
      note: form.note.trim(),
    }

    setSaving(true)
    if (existing) {
      // Changes apply from the next month on; transactions already added stay as they are.
      await updateRecurring(user.uid, id, item)
    } else {
      // Start from this month: if its day has already come, this month's transaction is added right away.
      const thisMonth = getMonthKey(toDateString(new Date()))
      await addRecurring(user.uid, { ...item, lastAddedMonth: addMonths(thisMonth, -1) })
    }
    navigate('/recurring')
  }

  async function handleDelete() {
    if (window.confirm(t('confirmDeleteRecurring'))) {
      await deleteRecurring(user.uid, id)
      navigate('/recurring')
    }
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit} noValidate>
      <h1>{existing ? t('editRecurring') : t('newRecurring')}</h1>

      <TypeSwitch value={form.type} onChange={(type) => setForm({ ...form, type, categoryId: '' })} />

      <div className="form-field">
        <label htmlFor="amount">{t('monthlyAmount')} (₺)</label>
        <input
          id="amount"
          className="amount-input"
          type="text"
          inputMode="decimal"
          placeholder={t('amountPlaceholder')}
          value={form.amount}
          onChange={(event) => updateField('amount', event.target.value)}
        />
        {errors.amount && <p className="error-text">{t(errors.amount)}</p>}
      </div>

      <div className="form-field">
        <span className="field-label">{t('category')}</span>
        <CategoryPicker
          categories={categoriesOfType}
          value={form.categoryId}
          onChange={(categoryId) => updateField('categoryId', categoryId)}
        />
        {errors.categoryId && <p className="error-text">{t(errors.categoryId)}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="dayOfMonth">{t('dayOfMonth')}</label>
        <select id="dayOfMonth" value={form.dayOfMonth} onChange={(event) => updateField('dayOfMonth', event.target.value)}>
          {DAYS.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
        {errors.dayOfMonth && <p className="error-text">{t(errors.dayOfMonth)}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="note">
          {t('recurringName')} <span className="optional">({t('optional')})</span>
        </label>
        <input
          id="note"
          type="text"
          maxLength={100}
          placeholder={t('recurringNamePlaceholder')}
          value={form.note}
          onChange={(event) => updateField('note', event.target.value)}
        />
      </div>

      <p className="form-hint">{existing ? t('recurringEditHint') : t('recurringNewHint')}</p>

      <div className="form-actions">
        <button type="submit" className="button" disabled={saving}>
          {t('save')}
        </button>
        <button type="button" className="button button-secondary" onClick={() => navigate('/recurring')}>
          {t('cancel')}
        </button>
        {existing && (
          <button type="button" className="button button-danger" onClick={handleDelete}>
            {t('delete')}
          </button>
        )}
      </div>
    </form>
  )
}

export default RecurringForm

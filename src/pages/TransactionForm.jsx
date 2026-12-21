// Add a new transaction (/transactions/new) or edit/delete one (/transactions/:id).
import { useState } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import CategoryPicker from '../components/CategoryPicker'
import TypeSwitch from '../components/TypeSwitch'
import { addTransaction, deleteTransaction, updateTransaction } from '../services/transactionService'
import { toDateString } from '../utils/format'
import { parseAmount, validateTransaction } from '../utils/validation'

function TransactionForm() {
  const { id } = useParams() // undefined when adding a new transaction
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { categories, transactions } = useData()
  const { t } = useLanguage()

  const existing = transactions.find((transaction) => transaction.id === id)

  // Start with the existing values when editing, or with empty values when adding.
  // (A function, so the starting values are only built once, not on every render.)
  const [form, setForm] = useState(() => ({
    type: existing ? existing.type : searchParams.get('type') || 'expense',
    amount: existing ? String(existing.amount) : '',
    categoryId: existing ? existing.categoryId : '',
    date: existing ? existing.date : toDateString(new Date()),
    note: existing ? existing.note : '',
  }))
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  // Editing an id that does not exist (for example, it was just deleted)
  if (id && !existing) {
    return <Navigate to="/transactions" replace />
  }

  const categoriesOfType = categories.filter((category) => category.type === form.type)

  function updateField(field, value) {
    setForm({ ...form, [field]: value })
    setErrors({ ...errors, [field]: undefined }) // hide the old error once the user fixes the field
  }

  function changeType(type) {
    // Categories are different for income and expense, so clear the choice
    setForm({ ...form, type, categoryId: '' })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const newErrors = validateTransaction(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }

    const transaction = {
      type: form.type,
      amount: parseAmount(form.amount),
      categoryId: form.categoryId,
      date: form.date,
      note: form.note.trim(),
    }

    setSaving(true)
    if (existing) {
      await updateTransaction(user.uid, id, transaction)
    } else {
      await addTransaction(user.uid, transaction)
    }
    navigate(-1) // go back to the page the user came from
  }

  async function handleDelete() {
    if (window.confirm(t('confirmDelete'))) {
      await deleteTransaction(user.uid, id)
      navigate(-1)
    }
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit} noValidate>
      <h1>{existing ? t('editTransaction') : t('newTransaction')}</h1>

      <TypeSwitch value={form.type} onChange={changeType} />

      <div className="form-field">
        <label htmlFor="amount">{t('amount')} (₺)</label>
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
        <label htmlFor="date">{t('date')}</label>
        <input id="date" type="date" value={form.date} onChange={(event) => updateField('date', event.target.value)} />
        {errors.date && <p className="error-text">{t(errors.date)}</p>}
      </div>

      <div className="form-field">
        <label htmlFor="note">
          {t('note')} <span className="optional">({t('optional')})</span>
        </label>
        <input
          id="note"
          type="text"
          maxLength={100}
          value={form.note}
          onChange={(event) => updateField('note', event.target.value)}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="button" disabled={saving}>
          {t('save')}
        </button>
        <button type="button" className="button button-secondary" onClick={() => navigate(-1)}>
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

export default TransactionForm

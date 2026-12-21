// Checks the transaction form. Returns an object with an i18n error key for every wrong field.
// An empty object means the form is valid.

// '150,50' or '150.50' -> 150.5. Returns NaN if it is not a number.
export function parseAmount(text) {
  return Number(String(text).trim().replace(',', '.'))
}

function isValidDate(dateString) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return false
  }
  const [year, month, day] = dateString.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  // new Date(2026, 1, 31) silently becomes March 3, so compare the parts back
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
}

function isValidAmount(text) {
  const amount = parseAmount(text)
  return text !== '' && !Number.isNaN(amount) && amount > 0
}

export function validateTransaction(form) {
  const errors = {}
  if (!isValidAmount(form.amount)) {
    errors.amount = 'errorAmount'
  }
  if (!form.categoryId) {
    errors.categoryId = 'errorCategory'
  }
  if (!isValidDate(form.date)) {
    errors.date = 'errorDate'
  }
  return errors
}

// Fixed item form: like a transaction, but with a day of the month (1-28) instead of a date.
export function validateRecurring(form) {
  const errors = {}
  if (!isValidAmount(form.amount)) {
    errors.amount = 'errorAmount'
  }
  if (!form.categoryId) {
    errors.categoryId = 'errorCategory'
  }
  const day = Number(form.dayOfMonth)
  if (!Number.isInteger(day) || day < 1 || day > 28) {
    errors.dayOfMonth = 'errorDayOfMonth'
  }
  return errors
}

// Formatting money, dates and months for the screen, in the selected language.

const locales = { tr: 'tr-TR', en: 'en-US' }

// 1250.5 -> '₺1.250,50' (tr) or '₺1,250.50' (en)
export function formatMoney(amount, language) {
  // narrowSymbol shows '₺' in every language (English would show 'TRY' otherwise)
  return new Intl.NumberFormat(locales[language], {
    style: 'currency',
    currency: 'TRY',
    currencyDisplay: 'narrowSymbol',
  }).format(amount)
}

// Turns 'YYYY-MM-DD' into a Date in local time (new Date('2026-12-21') would use UTC).
function parseDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number)
  return new Date(year, month - 1, day)
}

// '2026-12-21' -> '21 Ara 2026' (tr) or 'Dec 21, 2026' (en)
export function formatDate(dateString, language) {
  return new Intl.DateTimeFormat(locales[language], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parseDate(dateString))
}

// '2026-12' -> 'Aralık 2026' (tr) or 'December 2026' (en)
export function formatMonth(monthKey, language) {
  return new Intl.DateTimeFormat(locales[language], { month: 'long', year: 'numeric' }).format(
    parseDate(monthKey + '-01'),
  )
}

// Date -> 'YYYY-MM-DD'
export function toDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

// '2026-12' + 1 -> '2027-01', '2026-12' - 1 -> '2026-11'
export function addMonths(monthKey, count) {
  const date = parseDate(monthKey + '-01')
  date.setMonth(date.getMonth() + count)
  return toDateString(date).slice(0, 7)
}

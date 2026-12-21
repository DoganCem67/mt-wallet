// Pure helper functions for fixed (monthly repeating) items.
import { addMonths, toDateString } from './format'

// Months whose transaction is due but not added yet, oldest first.
// A month is due when its day has come: an item on day 5 is due for December from December 5.
// item.lastAddedMonth is the last month already added (on creation it is the month before the first one).
export function getDueMonths(item, today) {
  const todayString = toDateString(today)
  const dueMonths = []
  let monthKey = addMonths(item.lastAddedMonth, 1)
  while (`${monthKey}-${String(item.dayOfMonth).padStart(2, '0')}` <= todayString) {
    dueMonths.push(monthKey)
    monthKey = addMonths(monthKey, 1)
  }
  return dueMonths
}

// The next date this item will be added: 'YYYY-MM-DD'
export function getNextDate(item) {
  const nextMonth = addMonths(item.lastAddedMonth, 1)
  return `${nextMonth}-${String(item.dayOfMonth).padStart(2, '0')}`
}

// Monthly totals of all fixed items and what is left after them.
export function calculateRecurringTotals(items) {
  let income = 0
  let expense = 0
  for (const item of items) {
    if (item.type === 'income') {
      income += item.amount
    } else {
      expense += item.amount
    }
  }
  return { income, expense, left: income - expense }
}

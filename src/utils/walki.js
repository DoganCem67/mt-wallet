// Pure helper functions for Walki, the spending assistant. Walki only uses the user's own data.
import { calculateBudgets, getBudgetAlerts } from './budget'
import { addMonths, toDateString } from './format'
import { filterByMonth, getMonthKey, sumExpensesByCategory } from './transactions'

// Walki mentions a category when its spending went up by at least this much.
export const INCREASE_PERCENT = 20

// Days left in the month, today included: December 29 -> 3
export function getDaysLeft(today) {
  const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
  return lastDay - today.getDate() + 1
}

// The category whose spending went up the most (in money) compared with last month, or null.
// Only the same days are compared (for example December 1-10 with November 1-10),
// otherwise a month that has just started would always look cheaper.
export function findBiggestIncrease(categories, transactions, today) {
  const todayString = toDateString(today)
  const monthKey = getMonthKey(todayString)
  const lastMonthKey = addMonths(monthKey, -1)
  const day = todayString.slice(8)

  const untilToday = transactions.filter((transaction) => transaction.date.slice(8) <= day)
  const current = sumExpensesByCategory(filterByMonth(untilToday, monthKey))
  const previous = sumExpensesByCategory(filterByMonth(untilToday, lastMonthKey))

  let biggest = null
  for (const { categoryId, total } of current) {
    const category = categories.find((item) => item.id === categoryId)
    const before = previous.find((item) => item.categoryId === categoryId)
    if (!category || !before) continue // nothing to compare with

    const difference = total - before.total
    const percent = Math.round((difference / before.total) * 100)
    if (percent >= INCREASE_PERCENT && (!biggest || difference > biggest.difference)) {
      biggest = { category, difference, percent }
    }
  }
  return biggest
}

// Everything Walki has to say about this month, most important first:
// [{ type: 'over', category, amount }, { type: 'warning', category, percent, daysLeft },
//  { type: 'increase', category, percent }]
export function getWalkiTips(categories, transactions, today) {
  const monthTransactions = filterByMonth(transactions, getMonthKey(toDateString(today)))
  const alerts = getBudgetAlerts(calculateBudgets(categories, monthTransactions))

  const tips = alerts.map(({ category, spent, limit, percent, level }) =>
    level === 'over'
      ? { type: 'over', category, amount: spent - limit }
      : { type: 'warning', category, percent, daysLeft: getDaysLeft(today) },
  )

  const increase = findBiggestIncrease(categories, transactions, today)
  if (increase) {
    tips.push({ type: 'increase', category: increase.category, percent: increase.percent })
  }
  return tips
}

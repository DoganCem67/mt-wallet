// Pure helper functions for monthly budgets (spending limits per expense category).

// Warning starts when 80% of the limit is spent.
export const WARNING_PERCENT = 80

// 'ok' (below 80%), 'warning' (80% up to the limit) or 'over' (more than the limit)
export function getBudgetLevel(spent, limit) {
  if (spent > limit) {
    return 'over'
  }
  if ((spent / limit) * 100 >= WARNING_PERCENT) {
    return 'warning'
  }
  return 'ok'
}

// Budget status of every expense category that has a limit, for the given month's transactions.
// Returns [{ category, spent, limit, percent, level }], fullest first.
export function calculateBudgets(categories, monthTransactions) {
  return categories
    .filter((category) => category.type === 'expense' && category.monthlyLimit > 0)
    .map((category) => {
      const spent = monthTransactions
        .filter((transaction) => transaction.type === 'expense' && transaction.categoryId === category.id)
        .reduce((sum, transaction) => sum + transaction.amount, 0)
      const limit = category.monthlyLimit
      return {
        category,
        spent,
        limit,
        percent: Math.round((spent / limit) * 100),
        level: getBudgetLevel(spent, limit),
      }
    })
    .sort((a, b) => b.percent - a.percent)
}

// Only the budgets that need attention (yellow or red).
export function getBudgetAlerts(budgets) {
  return budgets.filter((budget) => budget.level !== 'ok')
}

// Pure helper functions for lists of transactions. They do not touch Firebase, so they are easy to test.

// Newest date first; for the same date, the one added last comes first.
export function sortNewestFirst(transactions) {
  return [...transactions].sort((a, b) => {
    if (a.date !== b.date) {
      return a.date < b.date ? 1 : -1
    }
    return b.createdAt - a.createdAt
  })
}

// '2026-12-21' -> '2026-12'
export function getMonthKey(dateString) {
  return dateString.slice(0, 7)
}

export function filterByMonth(transactions, monthKey) {
  return transactions.filter((transaction) => getMonthKey(transaction.date) === monthKey)
}

// Total income, total expense and balance (income - expense).
export function calculateTotals(transactions) {
  let income = 0
  let expense = 0
  for (const transaction of transactions) {
    if (transaction.type === 'income') {
      income += transaction.amount
    } else {
      expense += transaction.amount
    }
  }
  return { income, expense, balance: income - expense }
}

// Expense total per category, biggest first: [{ categoryId, total }]
export function sumExpensesByCategory(transactions) {
  const totals = {}
  for (const transaction of transactions) {
    if (transaction.type === 'expense') {
      totals[transaction.categoryId] = (totals[transaction.categoryId] || 0) + transaction.amount
    }
  }
  return Object.entries(totals)
    .map(([categoryId, total]) => ({ categoryId, total }))
    .sort((a, b) => b.total - a.total)
}

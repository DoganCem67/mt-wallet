// Sample transactions for the last 3 months, so the app can be shown without typing data.
// They use the ids of the default categories (see categoryService.js).
import { toDateString } from './format'

// One month of a typical student: [day of month, type, amount, categoryId, note in both languages]
const MONTH_TEMPLATE = [
  [1, 'income', 3000, 'income-scholarship', { tr: 'KYK bursu', en: 'Scholarship' }],
  [1, 'income', 2500, 'income-allowance', { tr: 'Aileden harçlık', en: 'Allowance from family' }],
  [3, 'expense', 2500, 'expense-rent', { tr: 'Ev kirası (payım)', en: 'Rent (my share)' }],
  [4, 'expense', 450, 'expense-bills', { tr: 'Elektrik + internet', en: 'Electricity + internet' }],
  [5, 'expense', 620, 'expense-groceries', { tr: 'Haftalık market', en: 'Weekly groceries' }],
  [6, 'expense', 185, 'expense-food', { tr: 'Yemekhane kartı', en: 'Cafeteria card' }],
  [8, 'expense', 300, 'expense-transport', { tr: 'Ulaşım kartı yükleme', en: 'Transit card top-up' }],
  [10, 'expense', 230, 'expense-entertainment', { tr: 'Sinema', en: 'Cinema' }],
  [12, 'expense', 540, 'expense-groceries', { tr: 'Market', en: 'Groceries' }],
  [14, 'income', 1800, 'income-salary', { tr: 'Kafe yarı zamanlı iş', en: 'Part-time job at a café' }],
  [15, 'expense', 120, 'expense-subscriptions', { tr: 'Müzik aboneliği', en: 'Music subscription' }],
  [16, 'expense', 500, 'expense-installment', { tr: 'Telefon taksiti', en: 'Phone installment' }],
  [18, 'expense', 260, 'expense-education', { tr: 'Ders kitabı', en: 'Textbook' }],
  [20, 'expense', 310, 'expense-food', { tr: 'Arkadaşlarla yemek', en: 'Dinner with friends' }],
  [24, 'expense', 480, 'expense-groceries', { tr: 'Market', en: 'Groceries' }],
  [27, 'expense', 150, 'expense-transport', { tr: 'Taksi', en: 'Taxi' }],
]

export function createDemoTransactions(today, language) {
  const transactions = []
  for (let monthsAgo = 2; monthsAgo >= 0; monthsAgo--) {
    for (const [day, type, amount, categoryId, note] of MONTH_TEMPLATE) {
      const date = new Date(today.getFullYear(), today.getMonth() - monthsAgo, day)
      if (date > today) continue // no transactions in the future
      // Change amounts a little from month to month so the months look different
      const variation = 1 + ((day * (monthsAgo + 3)) % 7) / 20 - 0.15
      const finalAmount = type === 'income' ? amount : Math.round(amount * variation)
      transactions.push({ type, amount: finalAmount, categoryId, date: toDateString(date), note: note[language] })
    }
  }
  return transactions
}

// Monthly limits for the demo, chosen so the overview shows a yellow and a red budget alert.
export const DEMO_BUDGETS = {
  'expense-groceries': 1500,
  'expense-food': 600,
  'expense-entertainment': 200,
  'expense-transport': 500,
  'expense-bills': 800,
}

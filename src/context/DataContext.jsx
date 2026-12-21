// Loads the signed-in user's categories, transactions and fixed items once and shares them with every page.
// Firestore keeps the lists up to date: any add/edit/delete shows up on all pages immediately.
import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'
import { useLanguage } from './LanguageContext'
import { createDefaultCategories, getDefaultCategoryName, subscribeToCategories } from '../services/categoryService'
import { addRecurringTransactions, subscribeToRecurring } from '../services/recurringService'
import { subscribeToTransactions } from '../services/transactionService'
import { getDueMonths } from '../utils/recurring'
import { sortNewestFirst } from '../utils/transactions'

const DataContext = createContext(null)

export function DataProvider({ children }) {
  const { user } = useAuth()
  const { language } = useLanguage()
  const [categories, setCategories] = useState(null) // null = not loaded yet
  const [transactions, setTransactions] = useState(null)
  const [recurringItems, setRecurringItems] = useState(null)

  useEffect(() => {
    const stopCategories = subscribeToCategories(user.uid, (list, fromCache) => {
      // A user without categories (a brand-new account) gets the ready-made ones.
      if (list.length === 0 && !fromCache) {
        createDefaultCategories(user.uid, language)
      }
      // Ready-made categories are shown in the selected language; the user's own ones as typed.
      const named = list.map((category) =>
        category.isDefault ? { ...category, name: getDefaultCategoryName(category.id, language) || category.name } : category,
      )
      named.sort((a, b) => a.name.localeCompare(b.name, language)) // alphabetical order
      setCategories(named)
    })
    const stopTransactions = subscribeToTransactions(user.uid, (list) => {
      setTransactions(sortNewestFirst(list))
    })
    const stopRecurring = subscribeToRecurring(user.uid, (list) => {
      // Add the transactions of fixed items whose day has come (for example rent on the 3rd).
      for (const item of list) {
        const dueMonths = getDueMonths(item, new Date())
        if (dueMonths.length > 0) {
          addRecurringTransactions(user.uid, item, dueMonths)
        }
      }
      setRecurringItems(list)
    })

    // Stop listening when the user signs out
    return () => {
      stopCategories()
      stopTransactions()
      stopRecurring()
    }
  }, [user.uid, language])

  const loading = categories === null || transactions === null || recurringItems === null

  return (
    <DataContext.Provider value={{ categories, transactions, recurringItems, loading }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  return useContext(DataContext)
}

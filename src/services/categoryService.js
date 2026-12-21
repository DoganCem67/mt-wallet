// Firestore functions for categories: users/{userId}/categories/{categoryId}
import { collection, deleteField, doc, onSnapshot, updateDoc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase'

// Ready-made categories every new user gets. Fixed ids make creating them safe to repeat.
const DEFAULT_CATEGORIES = [
  { id: 'income-scholarship', type: 'income', color: '#30a46c', name: { tr: 'Burs', en: 'Scholarship' } },
  { id: 'income-allowance', type: 'income', color: '#12a594', name: { tr: 'Harçlık', en: 'Allowance' } },
  { id: 'income-salary', type: 'income', color: '#3e63dd', name: { tr: 'Maaş', en: 'Salary' } },
  { id: 'income-other', type: 'income', color: '#8b8d98', name: { tr: 'Diğer', en: 'Other' } },
  { id: 'expense-rent', type: 'expense', color: '#e5484d', name: { tr: 'Kira', en: 'Rent' } },
  { id: 'expense-bills', type: 'expense', color: '#f2a541', name: { tr: 'Fatura', en: 'Bills' } },
  { id: 'expense-groceries', type: 'expense', color: '#30a46c', name: { tr: 'Market', en: 'Groceries' } },
  { id: 'expense-food', type: 'expense', color: '#f76b15', name: { tr: 'Yemek', en: 'Food' } },
  { id: 'expense-transport', type: 'expense', color: '#3e63dd', name: { tr: 'Ulaşım', en: 'Transport' } },
  { id: 'expense-entertainment', type: 'expense', color: '#8e4ec6', name: { tr: 'Eğlence', en: 'Entertainment' } },
  { id: 'expense-education', type: 'expense', color: '#12a594', name: { tr: 'Eğitim', en: 'Education' } },
  { id: 'expense-subscriptions', type: 'expense', color: '#d6409f', name: { tr: 'Abonelikler', en: 'Subscriptions' } },
  { id: 'expense-installment', type: 'expense', color: '#a18072', name: { tr: 'Taksit', en: 'Installment' } },
  { id: 'expense-other', type: 'expense', color: '#8b8d98', name: { tr: 'Diğer', en: 'Other' } },
]

function categoriesCollection(userId) {
  return collection(db, 'users', userId, 'categories')
}

// Name of a ready-made category in the given language, so they follow the language setting.
export function getDefaultCategoryName(categoryId, language) {
  const category = DEFAULT_CATEGORIES.find((item) => item.id === categoryId)
  return category ? category.name[language] : null
}

// Writes all default categories at once. Names are saved in the user's current language.
export function createDefaultCategories(userId, language) {
  const batch = writeBatch(db)
  for (const category of DEFAULT_CATEGORIES) {
    batch.set(doc(categoriesCollection(userId), category.id), {
      name: category.name[language],
      type: category.type,
      color: category.color,
      isDefault: true,
    })
  }
  return batch.commit()
}

// Calls onChange with the category list now and every time it changes.
// Returns a function that stops listening.
export function subscribeToCategories(userId, onChange) {
  return onSnapshot(categoriesCollection(userId), (snapshot) => {
    const categories = snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))
    // fromCache = true means the data may be old (offline); false means it came from the server
    onChange(categories, snapshot.metadata.fromCache)
  })
}

// Sets the monthly spending limit of a category. A limit of 0 removes it.
export function setMonthlyLimit(userId, categoryId, limit) {
  return updateDoc(doc(categoriesCollection(userId), categoryId), {
    monthlyLimit: limit > 0 ? limit : deleteField(),
  })
}

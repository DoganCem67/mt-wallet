// Firestore functions for fixed (monthly repeating) income and expenses:
// users/{userId}/recurring/{recurringId}
import { addDoc, collection, deleteDoc, doc, onSnapshot, serverTimestamp, updateDoc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase'

function recurringCollection(userId) {
  return collection(db, 'users', userId, 'recurring')
}

// item = { type, amount, categoryId, dayOfMonth, note, lastAddedMonth }
export function addRecurring(userId, item) {
  return addDoc(recurringCollection(userId), item)
}

export function updateRecurring(userId, recurringId, item) {
  return updateDoc(doc(recurringCollection(userId), recurringId), item)
}

// Only the fixed item is deleted; transactions it already added stay in the history.
export function deleteRecurring(userId, recurringId) {
  return deleteDoc(doc(recurringCollection(userId), recurringId))
}

// Adds the item's transaction for each month in monthKeys (for example ['2026-11', '2026-12'])
// and remembers the last month, all in one write.
export function addRecurringTransactions(userId, item, monthKeys) {
  const batch = writeBatch(db)
  for (const monthKey of monthKeys) {
    // A fixed id (one per item and month) means the same month can never be added twice,
    // even if the app is open in two tabs.
    const transactionRef = doc(db, 'users', userId, 'transactions', `recurring-${item.id}-${monthKey}`)
    batch.set(transactionRef, {
      type: item.type,
      amount: item.amount,
      categoryId: item.categoryId,
      date: `${monthKey}-${String(item.dayOfMonth).padStart(2, '0')}`,
      note: item.note,
      recurringId: item.id,
      createdAt: serverTimestamp(),
    })
  }
  batch.update(doc(recurringCollection(userId), item.id), { lastAddedMonth: monthKeys[monthKeys.length - 1] })
  return batch.commit()
}

// Calls onChange with the list now and every time it changes. Returns a function that stops listening.
export function subscribeToRecurring(userId, onChange) {
  return onSnapshot(recurringCollection(userId), (snapshot) => {
    onChange(snapshot.docs.map((document) => ({ id: document.id, ...document.data() })))
  })
}

// Firestore functions for income/expense records: users/{userId}/transactions/{transactionId}
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase'

function transactionsCollection(userId) {
  return collection(db, 'users', userId, 'transactions')
}

// transaction = { type, amount, categoryId, date, note }
export function addTransaction(userId, transaction) {
  return addDoc(transactionsCollection(userId), { ...transaction, createdAt: serverTimestamp() })
}

export function updateTransaction(userId, transactionId, transaction) {
  return updateDoc(doc(transactionsCollection(userId), transactionId), transaction)
}

export function deleteTransaction(userId, transactionId) {
  return deleteDoc(doc(transactionsCollection(userId), transactionId))
}

// Adds many transactions in one write (used for the demo data).
export function addTransactions(userId, transactions) {
  const batch = writeBatch(db)
  for (const transaction of transactions) {
    batch.set(doc(transactionsCollection(userId)), { ...transaction, createdAt: serverTimestamp() })
  }
  return batch.commit()
}

// Calls onChange with all transactions now and every time they change.
// Returns a function that stops listening.
export function subscribeToTransactions(userId, onChange) {
  return onSnapshot(transactionsCollection(userId), (snapshot) => {
    const transactions = snapshot.docs.map((document) => {
      const data = document.data({ serverTimestamps: 'estimate' })
      return { ...data, id: document.id, createdAt: data.createdAt?.toMillis() ?? 0 }
    })
    onChange(transactions)
  })
}

// Sign up, sign in and sign out with Firebase Authentication (email + password).
// Pages call these functions instead of using Firebase directly.
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { auth } from '../firebase'

export function registerUser(email, password) {
  return createUserWithEmailAndPassword(auth, email, password)
}

export function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password)
}

export function logoutUser() {
  return signOut(auth)
}

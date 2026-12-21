// Turns a Firebase Authentication error code into a key of our i18n dictionaries.
// Example: 'auth/email-already-in-use' -> 'errorEmailInUse'
const errorKeys = {
  'auth/invalid-credential': 'errorWrongCredentials',
  'auth/wrong-password': 'errorWrongCredentials',
  'auth/user-not-found': 'errorWrongCredentials',
  'auth/email-already-in-use': 'errorEmailInUse',
  'auth/weak-password': 'errorWeakPassword',
  'auth/invalid-email': 'errorInvalidEmail',
  'auth/too-many-requests': 'errorTooManyRequests',
  'auth/network-request-failed': 'errorNetwork',
}

export function getAuthErrorKey(errorCode) {
  return errorKeys[errorCode] || 'errorUnknown'
}

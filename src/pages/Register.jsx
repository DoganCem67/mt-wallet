// Sign-up page: email + password (typed twice) form.
import { useState } from 'react'
import { Link, Navigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import LanguageSwitch from '../components/LanguageSwitch'
import { registerUser } from '../services/authService'
import { getAuthErrorKey } from '../utils/authErrors'

function Register() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordRepeat, setPasswordRepeat] = useState('')
  const [errorKey, setErrorKey] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Firebase signs the new user in automatically, so after sign-up we go to the app.
  if (user) {
    return <Navigate to="/" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorKey('')

    if (password !== passwordRepeat) {
      setErrorKey('errorPasswordsDontMatch')
      return
    }

    setSubmitting(true)
    try {
      await registerUser(email, password)
    } catch (error) {
      setErrorKey(getAuthErrorKey(error.code))
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-language">
        <LanguageSwitch />
      </div>
      <p className="auth-brand">{t('appName')}</p>
      <p className="auth-tagline">{t('authTagline')}</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>{t('registerTitle')}</h1>

        <div className="form-field">
          <label htmlFor="email">{t('email')}</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="password">{t('password')}</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="passwordRepeat">{t('passwordRepeat')}</label>
          <input
            id="passwordRepeat"
            type="password"
            autoComplete="new-password"
            required
            value={passwordRepeat}
            onChange={(event) => setPasswordRepeat(event.target.value)}
          />
        </div>

        {errorKey && <p className="error-text">{t(errorKey)}</p>}

        <button type="submit" className="button auth-submit" disabled={submitting}>
          {t('registerButton')}
        </button>

        <p className="auth-switch">
          {t('haveAccount')} <Link to="/login">{t('loginTitle')}</Link>
        </p>
      </form>
    </div>
  )
}

export default Register

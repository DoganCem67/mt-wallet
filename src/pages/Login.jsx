// Sign-in page: email + password form.
import { useState } from 'react'
import { Link, Navigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import LanguageSwitch from '../components/LanguageSwitch'
import { loginUser } from '../services/authService'
import { getAuthErrorKey } from '../utils/authErrors'

function Login() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorKey, setErrorKey] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Already signed in? Go to the app. (This also happens right after a successful sign-in.)
  if (user) {
    return <Navigate to="/" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    setErrorKey('')
    setSubmitting(true)
    try {
      await loginUser(email, password)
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
        <h1>{t('loginTitle')}</h1>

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
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        {errorKey && <p className="error-text">{t(errorKey)}</p>}

        <button type="submit" className="button auth-submit" disabled={submitting}>
          {t('loginButton')}
        </button>

        <p className="auth-switch">
          {t('noAccount')} <Link to="/register">{t('registerTitle')}</Link>
        </p>
      </form>
    </div>
  )
}

export default Login

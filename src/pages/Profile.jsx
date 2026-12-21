// Profile and settings: account info, language, theme and sign-out.
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import LanguageSwitch from '../components/LanguageSwitch'
import OptionSwitch from '../components/OptionSwitch'
import { logoutUser } from '../services/authService'
import { formatDate, toDateString } from '../utils/format'

function Profile() {
  const { user } = useAuth()
  const { transactions, recurringItems } = useData()
  const { language, t } = useLanguage()
  const { theme, setTheme } = useTheme()

  // Firebase keeps the sign-up time of every user
  const memberSince = formatDate(toDateString(new Date(user.metadata.creationTime)), language)

  return (
    <>
      <h1>{t('profileTitle')}</h1>

      <section className="profile-card">
        {/* First letter of the email as a simple avatar */}
        <span className="avatar avatar-large" aria-hidden="true">
          {user.email[0].toUpperCase()}
        </span>
        <div className="profile-info">
          <p className="profile-email">{user.email}</p>
          <p className="profile-meta">{t('memberSince').replace('{date}', memberSince)}</p>
          <p className="profile-meta">
            {t('profileStats')
              .replace('{transactions}', transactions.length)
              .replace('{recurring}', recurringItems.length)}
          </p>
        </div>
      </section>

      <section className="section">
        <h2>{t('settings')}</h2>
        <div className="setting">
          <div>
            <p className="setting-name">{t('language')}</p>
            <p className="setting-hint">{t('languageHint')}</p>
          </div>
          <LanguageSwitch />
        </div>
        <div className="setting">
          <div>
            <p className="setting-name">{t('theme')}</p>
            <p className="setting-hint">{t('themeHint')}</p>
          </div>
          <OptionSwitch
            label={t('theme')}
            options={[
              { value: 'light', label: t('themeLight') },
              { value: 'dark', label: t('themeDark') },
            ]}
            value={theme}
            onChange={setTheme}
          />
        </div>
      </section>

      <section className="section">
        <h2>{t('account')}</h2>
        <button type="button" className="button button-danger" onClick={logoutUser}>
          {t('logout')}
        </button>
      </section>
    </>
  )
}

export default Profile

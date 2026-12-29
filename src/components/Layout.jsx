// The frame around every app page: header with app name and profile link, navigation, page content.
import { Link, NavLink, Outlet } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import Walki from './Walki'

function Layout() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const { loading } = useData()

  return (
    <div className="layout">
      <header className="app-header">
        <span className="app-name">{t('appName')}</span>
        {/* First letter of the email; opens the profile and settings page */}
        <Link to="/profile" className="avatar" aria-label={t('profileTitle')}>
          {user.email[0].toUpperCase()}
        </Link>
      </header>

      {/* On phones this bar sticks to the bottom of the screen (see index.css) */}
      <nav className="app-nav">
        <NavLink to="/" end>
          {t('navOverview')}
        </NavLink>
        <NavLink to="/transactions" end>
          {t('navTransactions')}
        </NavLink>
        <NavLink to="/recurring">{t('navRecurring')}</NavLink>
        <NavLink to="/budget">{t('navBudget')}</NavLink>
        <NavLink to="/transactions/new" className="nav-add">
          + {t('navAdd')}
        </NavLink>
      </nav>

      {/* Pages are shown after the user's data has loaded */}
      <main className="app-main">{loading ? <p className="page-message">{t('loading')}</p> : <Outlet />}</main>

      {/* Spending assistant in the bottom right corner */}
      {!loading && <Walki />}
    </div>
  )
}

export default Layout

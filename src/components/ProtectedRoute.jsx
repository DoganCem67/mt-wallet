// Shows the app pages only to signed-in users. Others are sent to the login page.
import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { DataProvider } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'

function ProtectedRoute() {
  const { user, loading } = useAuth()
  const { t } = useLanguage()

  // Wait until Firebase knows if someone is signed in, otherwise we would redirect too early.
  if (loading) {
    return <p className="page-message">{t('loading')}</p>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  // <Outlet /> renders the child route. DataProvider loads this user's data for all app pages.
  return (
    <DataProvider>
      <Outlet />
    </DataProvider>
  )
}

export default ProtectedRoute

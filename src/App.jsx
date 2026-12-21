// All pages of the app and their URLs.
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Budget from './pages/Budget'
import Login from './pages/Login'
import Overview from './pages/Overview'
import Profile from './pages/Profile'
import Recurring from './pages/Recurring'
import RecurringForm from './pages/RecurringForm'
import Register from './pages/Register'
import TransactionForm from './pages/TransactionForm'
import Transactions from './pages/Transactions'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Pages for signed-in users only, shown inside the Layout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Overview />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/transactions/new" element={<TransactionForm />} />
            <Route path="/transactions/:id" element={<TransactionForm />} />
            <Route path="/recurring" element={<Recurring />} />
            <Route path="/recurring/new" element={<RecurringForm />} />
            <Route path="/recurring/:id" element={<RecurringForm />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Route>

        {/* Unknown URL: go to the overview (or login, if signed out) */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

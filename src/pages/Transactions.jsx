// All transactions of the user, newest first.
import { Link } from 'react-router'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import TransactionList from '../components/TransactionList'

function Transactions() {
  const { categories, transactions } = useData()
  const { t } = useLanguage()

  return (
    <>
      <div className="section-header">
        <h1>{t('transactionsTitle')}</h1>
        <Link to="/transactions/new" className="button">
          + {t('newTransaction')}
        </Link>
      </div>

      {transactions.length === 0 ? (
        <p className="page-message">{t('noTransactions')}</p>
      ) : (
        <TransactionList transactions={transactions} categories={categories} />
      )}
    </>
  )
}

export default Transactions

// A list of transactions, each shown with its category.
import TransactionRow from './TransactionRow'

function TransactionList({ transactions, categories }) {
  return (
    <ul className="transaction-list">
      {transactions.map((transaction) => (
        <TransactionRow
          key={transaction.id}
          transaction={transaction}
          category={categories.find((category) => category.id === transaction.categoryId)}
        />
      ))}
    </ul>
  )
}

export default TransactionList

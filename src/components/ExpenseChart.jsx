// Donut chart of the month's expenses by category, with a legend that lists the amounts.
import { Pie, PieChart } from 'recharts'
import { useLanguage } from '../context/LanguageContext'
import { formatMoney } from '../utils/format'

// expenses = [{ categoryId, total }] (biggest first), totalExpense = sum of all totals
function ExpenseChart({ expenses, categories, totalExpense }) {
  const { language, t } = useLanguage()

  // Recharts reads the slice size from "value" and the slice color from "fill".
  const chartData = expenses.map((expense) => {
    const category = categories.find((item) => item.id === expense.categoryId)
    return {
      id: expense.categoryId,
      name: category ? category.name : t('unknownCategory'),
      value: expense.total,
      fill: category ? category.color : '#8b8d98',
    }
  })

  return (
    <div className="expense-chart">
      <PieChart width={180} height={180}>
        <Pie
          data={chartData}
          dataKey="value"
          innerRadius={55}
          outerRadius={85}
          paddingAngle={2}
          stroke="none"
          animationDuration={600}
        />
      </PieChart>

      <ul className="chart-legend">
        {chartData.map((item) => (
          <li key={item.id}>
            <span className="category-dot" style={{ background: item.fill }} />
            <span className="legend-name">{item.name}</span>
            <span className="legend-percent">{Math.round((item.value / totalExpense) * 100)}%</span>
            <span className="amount">{formatMoney(item.value, language)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ExpenseChart

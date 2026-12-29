// Walki, the spending assistant: a button in the bottom right corner that opens a small panel
// with warnings and tips about this month. It is not a chatbot; see utils/walki.js for the rules.
import { useState } from 'react'
import { useData } from '../context/DataContext'
import { useLanguage } from '../context/LanguageContext'
import { formatMoney } from '../utils/format'
import { getWalkiTips } from '../utils/walki'

// Tip type -> i18n key of its title and text
const TIP_TITLES = { over: 'walkiOverTitle', warning: 'walkiWarningTitle', increase: 'walkiIncreaseTitle' }
const TIP_TEXTS = { over: 'walkiOverText', warning: 'walkiWarningText', increase: 'walkiIncreaseText' }

function Walki() {
  const { categories, transactions } = useData()
  const { language, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [today] = useState(() => new Date())

  const tips = getWalkiTips(categories, transactions, today)

  // Fills in the {placeholders} of a tip's text
  function getTipText(tip) {
    return t(TIP_TEXTS[tip.type])
      .replace('{category}', tip.category.name)
      .replace('{amount}', formatMoney(tip.amount || 0, language))
      .replace('{percent}', tip.percent)
      .replace('{days}', tip.daysLeft)
  }

  return (
    <aside className="walki" aria-label="Walki">
      {open && (
        <div className="walki-panel" id="walki-panel">
          <h2>Walki</h2>
          <p className="walki-intro">{t('walkiIntro')}</p>
          {tips.length === 0 ? (
            <p className="walki-empty">{t(transactions.length === 0 ? 'walkiNoData' : 'walkiAllGood')}</p>
          ) : (
            <ul className="walki-tips">
              {tips.map((tip) => (
                <li key={`${tip.type}-${tip.category.id}`} className={`walki-tip tip-${tip.type}`}>
                  <strong>{t(TIP_TITLES[tip.type])}</strong>
                  <p>{getTipText(tip)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <button
        type="button"
        className="button walki-button"
        aria-expanded={open}
        aria-controls={open ? 'walki-panel' : undefined}
        onClick={() => setOpen(!open)}
      >
        {open ? t('walkiClose') : 'Walki'}
        {!open && tips.length > 0 && <span className="walki-count">{tips.length}</span>}
      </button>
    </aside>
  )
}

export default Walki

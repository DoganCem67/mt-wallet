// Holds the selected language (Turkish by default) and gives pages the t() function.
// Usage in a component: const { t } = useLanguage(); then <h1>{t('appName')}</h1>
import { createContext, useContext, useEffect, useState } from 'react'
import tr from '../i18n/tr'
import en from '../i18n/en'

const dictionaries = { tr, en }
const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  // Remember the choice in the browser so it stays after a page refresh.
  const [language, setLanguageState] = useState(localStorage.getItem('language') || 'tr')

  // Tell the browser (and screen readers) which language the page is in: <html lang="tr">
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  function setLanguage(newLanguage) {
    localStorage.setItem('language', newLanguage)
    setLanguageState(newLanguage)
  }

  // Returns the text for a key, or the key itself if the text is missing.
  function t(key) {
    return dictionaries[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

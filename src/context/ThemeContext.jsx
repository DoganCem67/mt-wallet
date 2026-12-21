// Holds the color theme ('light' or 'dark') and remembers it in the browser.
// The theme is applied as <html data-theme="dark">; index.css changes the color variables for it.
import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(localStorage.getItem('theme') || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function setTheme(newTheme) {
    localStorage.setItem('theme', newTheme)
    setThemeState(newTheme)
  }

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}

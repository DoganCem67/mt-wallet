// Türkçe / English switch. The language names are not translated, so everyone can find their own.
import { useLanguage } from '../context/LanguageContext'
import OptionSwitch from './OptionSwitch'

const LANGUAGE_OPTIONS = [
  { value: 'tr', label: 'Türkçe' },
  { value: 'en', label: 'English' },
]

function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage()
  return <OptionSwitch label={t('language')} options={LANGUAGE_OPTIONS} value={language} onChange={setLanguage} />
}

export default LanguageSwitch

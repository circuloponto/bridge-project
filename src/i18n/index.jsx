import { createContext, useContext, useEffect, useState } from 'react'
import { LOCALES } from './locales.js'

const STORAGE_KEY = 'bridge-lang'

function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && LOCALES[saved]) return saved
  } catch {
    /* storage unavailable */
  }
  for (const l of navigator.languages || [navigator.language]) {
    const code = l?.slice(0, 2).toLowerCase()
    if (LOCALES[code]) return code
  }
  return 'en'
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage unavailable */
    }
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: LOCALES[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

/** Access the current locale: `const { t, lang, setLang } = useLang()` */
// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  return useContext(LanguageContext)
}

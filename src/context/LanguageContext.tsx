import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Lang = 'en' | 'ar'

interface LanguageContextType {
  lang: Lang
  setLang: (l: Lang) => void
  isArabic: boolean
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  isArabic: false,
})

function detectUAE(): boolean {
  const nav = navigator.language || ''
  if (nav.startsWith('ar')) return true
  try {
    const stored = localStorage.getItem('ma_lang')
    if (stored === 'ar') return true
    if (stored === 'en') return false
  } catch {}
  return false
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')
  const [detected, setDetected] = useState(false)

  useEffect(() => {
    const isUAE = detectUAE()
    setLangState(isUAE ? 'ar' : 'en')
    setDetected(true)

    fetch('https://ipapi.co/json/')
      .then(r => r.json())
      .then(data => {
        const stored = localStorage.getItem('ma_lang')
        if (!stored && (data.country_code === 'AE' || data.country_code === 'SA' || data.country_code === 'KW' || data.country_code === 'QA' || data.country_code === 'BH' || data.country_code === 'OM')) {
          setLangState('ar')
          localStorage.setItem('ma_lang', 'ar')
        }
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!detected) return
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang, detected])

  function setLang(l: Lang) {
    setLangState(l)
    localStorage.setItem('ma_lang', l)
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, isArabic: lang === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

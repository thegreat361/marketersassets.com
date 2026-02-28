import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type Lang = 'en' | 'ar' | 'es' | 'fr' | 'de' | 'pt' | 'zh' | 'hi' | 'ja' | 'ko' | 'ru' | 'tr'

export interface LangMeta {
  code: Lang
  label: string
  dir: 'ltr' | 'rtl'
  locale: string
  voiceLang: string
}

export const LANGUAGES: Record<Lang, LangMeta> = {
  en: { code: 'en', label: 'English',    dir: 'ltr', locale: 'en-US', voiceLang: 'en-US' },
  ar: { code: 'ar', label: 'العربية',    dir: 'rtl', locale: 'ar-SA', voiceLang: 'ar-SA' },
  es: { code: 'es', label: 'Español',    dir: 'ltr', locale: 'es-ES', voiceLang: 'es-ES' },
  fr: { code: 'fr', label: 'Français',   dir: 'ltr', locale: 'fr-FR', voiceLang: 'fr-FR' },
  de: { code: 'de', label: 'Deutsch',    dir: 'ltr', locale: 'de-DE', voiceLang: 'de-DE' },
  pt: { code: 'pt', label: 'Português',  dir: 'ltr', locale: 'pt-BR', voiceLang: 'pt-BR' },
  zh: { code: 'zh', label: '中文',       dir: 'ltr', locale: 'zh-CN', voiceLang: 'zh-CN' },
  hi: { code: 'hi', label: 'हिन्दी',    dir: 'ltr', locale: 'hi-IN', voiceLang: 'hi-IN' },
  ja: { code: 'ja', label: '日本語',     dir: 'ltr', locale: 'ja-JP', voiceLang: 'ja-JP' },
  ko: { code: 'ko', label: '한국어',     dir: 'ltr', locale: 'ko-KR', voiceLang: 'ko-KR' },
  ru: { code: 'ru', label: 'Русский',    dir: 'ltr', locale: 'ru-RU', voiceLang: 'ru-RU' },
  tr: { code: 'tr', label: 'Türkçe',    dir: 'ltr', locale: 'tr-TR', voiceLang: 'tr-TR' },
}

const COUNTRY_TO_LANG: Record<string, Lang> = {
  AE: 'ar', SA: 'ar', KW: 'ar', QA: 'ar', BH: 'ar', OM: 'ar', EG: 'ar', IQ: 'ar', JO: 'ar', LB: 'ar', MA: 'ar', DZ: 'ar', TN: 'ar', LY: 'ar', YE: 'ar', SY: 'ar',
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es', VE: 'es', EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es', HN: 'es', PY: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es',
  FR: 'fr', BE: 'fr', CH: 'fr', CA: 'fr', SN: 'fr', CI: 'fr', CM: 'fr', MG: 'fr',
  DE: 'de', AT: 'de',
  BR: 'pt', PT: 'pt', AO: 'pt', MZ: 'pt',
  CN: 'zh', TW: 'zh', HK: 'zh', SG: 'zh',
  IN: 'hi',
  JP: 'ja',
  KR: 'ko',
  RU: 'ru', BY: 'ru', KZ: 'ru',
  TR: 'tr',
}

interface LanguageContextType {
  lang: Lang
  meta: LangMeta
  setLang: (l: Lang) => void
  isArabic: boolean
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  meta: LANGUAGES['en'],
  setLang: () => {},
  isArabic: false,
})

function detectFromBrowser(): Lang {
  const nav = navigator.language || ''
  const base = nav.split('-')[0].toLowerCase()
  const found = Object.values(LANGUAGES).find(l => l.locale.toLowerCase().startsWith(base))
  return found ? found.code : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')
  const [detected, setDetected] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('ma_lang') as Lang | null
    if (stored && LANGUAGES[stored]) {
      setLangState(stored)
      setDetected(true)
      return
    }

    const browserLang = detectFromBrowser()
    setLangState(browserLang)
    setDetected(true)

    fetch('https://ipapi.co/json/')
      .then(r => r.json())
      .then(data => {
        const cc: string = data.country_code || ''
        const mapped = COUNTRY_TO_LANG[cc]
        if (mapped) {
          setLangState(mapped)
          localStorage.setItem('ma_lang', mapped)
        }
      })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (!detected) return
    const meta = LANGUAGES[lang]
    document.documentElement.lang = meta.locale
    document.documentElement.dir = meta.dir
  }, [lang, detected])

  function setLang(l: Lang) {
    setLangState(l)
    localStorage.setItem('ma_lang', l)
  }

  return (
    <LanguageContext.Provider value={{ lang, meta: LANGUAGES[lang], setLang, isArabic: lang === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}

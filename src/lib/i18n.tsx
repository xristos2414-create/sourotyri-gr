import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { pageContent, translations, type Lang } from '../data/content'

const STORAGE_KEY = 'souro-lang'

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (typeof translations)[Lang]
  page: (typeof pageContent)[Lang]
}

const LangContext = createContext<LangContextValue>({
  lang: 'el',
  setLang: () => {},
  t: translations.el,
  page: pageContent.el,
})

function isLang(value: string | null): value is Lang {
  return value === 'el' || value === 'en' || value === 'de' || value === 'it' || value === 'fr'
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('el')

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (isLang(stored)) setLangState(stored)
    } catch {
      // storage unavailable: keep the default language
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // storage unavailable: selection only lives for this page view
    }
  }, [])

  const value = useMemo(
    () => ({ lang, setLang, t: translations[lang], page: pageContent[lang] }),
    [lang, setLang],
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

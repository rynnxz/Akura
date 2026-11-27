'use client'

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { siteId, type TranslationKey } from '@/content/site.id'
import { siteEn } from '@/content/site.en'
import type { BilingualText, LocaleCode } from '@/content/pricing'

interface LanguageContextType {
  language: LocaleCode
  setLanguage: (lang: LocaleCode) => void
  t: (key: TranslationKey) => string
  pick: (bilingual: BilingualText) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const dictionaries: Record<LocaleCode, Record<TranslationKey, string>> = {
  id: siteId,
  en: siteEn,
}

const LANGUAGE_EVENT = 'akura-language-change'

function subscribeLanguage(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(LANGUAGE_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(LANGUAGE_EVENT, callback)
  }
}

function getLanguageSnapshot(): LocaleCode {
  try {
    const saved = localStorage.getItem('language')
    return saved === 'en' ? 'en' : 'id'
  } catch {
    return 'id'
  }
}

function getLanguageServerSnapshot(): LocaleCode {
  return 'id'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot
  )

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = (lang: LocaleCode) => {
    try {
      localStorage.setItem('language', lang)
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = lang
    window.dispatchEvent(new Event(LANGUAGE_EVENT))
  }

  const t = (key: TranslationKey): string => {
    return dictionaries[language][key] ?? siteId[key]
  }

  const pick = (bilingual: BilingualText): string => {
    return bilingual[language] ?? bilingual.id
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, pick }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

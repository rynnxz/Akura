'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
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

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LocaleCode>('id')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('language') as LocaleCode | null
      if (saved === 'id' || saved === 'en') {
        setLanguageState(saved)
        document.documentElement.lang = saved
      }
    } catch {
      // Ignore storage access errors in restricted webviews
    }
  }, [])

  const setLanguage = (lang: LocaleCode) => {
    setLanguageState(lang)
    try {
      localStorage.setItem('language', lang)
      document.documentElement.lang = lang
    } catch {
      // Ignore storage access errors
    }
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

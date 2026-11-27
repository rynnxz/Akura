'use client'

import { useLanguage } from '@/lib/language-context'

export function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
      className="inline-flex min-h-11 items-center border-2 border-border-strong bg-card p-0.5 text-xs font-extrabold text-foreground transition-colors hover:bg-secondary"
      aria-label={t('nav.langSwitch')}
    >
      <span
        className={`px-2 py-1 transition-colors ${
          language === 'id'
            ? 'bg-foreground text-background'
            : 'text-muted-foreground'
        }`}
      >
        ID
      </span>
      <span
        className={`px-2 py-1 transition-colors ${
          language === 'en'
            ? 'bg-foreground text-background'
            : 'text-muted-foreground'
        }`}
      >
        EN
      </span>
    </button>
  )
}

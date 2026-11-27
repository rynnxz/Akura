'use client'

import { useLanguage } from '@/lib/language-context'

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      role="group"
      aria-label="Pilihan bahasa"
      className="inline-flex min-h-11 items-center border-2 border-border-strong bg-card p-0.5 text-xs font-extrabold text-foreground"
    >
      <button
        type="button"
        onClick={() => setLanguage('id')}
        aria-pressed={language === 'id'}
        className={`inline-flex min-h-9 min-w-9 items-center justify-center px-2 py-1 transition-colors ${
          language === 'id'
            ? 'bg-foreground text-background'
            : 'text-foreground hover:bg-secondary'
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`inline-flex min-h-9 min-w-9 items-center justify-center px-2 py-1 transition-colors ${
          language === 'en'
            ? 'bg-foreground text-background'
            : 'text-foreground hover:bg-secondary'
        }`}
      >
        EN
      </button>
    </div>
  )
}

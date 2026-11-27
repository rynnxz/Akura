'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const { t } = useLanguage()

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme')
      const resolved = saved === 'dark' ? 'dark' : 'light'
      setTheme(resolved)
      document.documentElement.classList.toggle('dark', resolved === 'dark')
      const meta = document.querySelector('meta[name="color-scheme"]')
      if (meta) meta.setAttribute('content', resolved)
    } catch {
      // Default to light
    }
  }, [])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    document.documentElement.classList.toggle('dark', nextTheme === 'dark')
    const meta = document.querySelector('meta[name="color-scheme"]')
    if (meta) meta.setAttribute('content', nextTheme)
    try {
      localStorage.setItem('theme', nextTheme)
    } catch {
      // Ignore storage restrictions
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex min-h-11 min-w-11 items-center justify-center border-2 border-border-strong bg-card px-2.5 py-2 text-xs font-bold text-foreground transition-colors hover:bg-secondary"
      aria-label={theme === 'light' ? t('nav.themeDark') : t('nav.themeLight')}
      title={theme === 'light' ? t('nav.themeDark') : t('nav.themeLight')}
    >
      {theme === 'light' ? (
        <Sun className="size-4 text-foreground" aria-hidden="true" />
      ) : (
        <Moon className="size-4 text-foreground" aria-hidden="true" />
      )}
    </button>
  )
}

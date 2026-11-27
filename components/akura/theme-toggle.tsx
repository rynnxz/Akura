'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

type ThemeMode = 'light' | 'dark'
const THEME_EVENT = 'akura-theme-change'

function subscribeTheme(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener(THEME_EVENT, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(THEME_EVENT, callback)
  }
}

function getThemeSnapshot(): ThemeMode {
  try {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

function getThemeServerSnapshot(): ThemeMode {
  return 'light'
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  )
  const { t } = useLanguage()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const meta = document.querySelector('meta[name="color-scheme"]')
    if (meta) meta.setAttribute('content', theme)
  }, [theme])

  const toggleTheme = () => {
    const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', nextTheme)
    } catch {
      // Ignore storage restrictions
    }
    window.dispatchEvent(new Event(THEME_EVENT))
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

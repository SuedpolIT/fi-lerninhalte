'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'
const storageKey = 'lernraum-theme'

function currentTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => setTheme(currentTheme()), [])

  function toggleTheme() {
    const nextTheme: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    document.documentElement.style.colorScheme = nextTheme
    localStorage.setItem(storageKey, nextTheme)
    setTheme(nextTheme)
  }

  const dark = theme === 'dark'
  return <section className="account-theme-setting" aria-labelledby="theme-setting-title">
    <div><span className="section-kicker">Darstellung</span><h3 id="theme-setting-title">Dark Mode</h3><p>{dark ? 'Die dunkle Darstellung ist aktiv.' : 'Die helle Darstellung ist aktiv.'}</p></div>
    <button type="button" className={dark ? 'is-dark' : ''} role="switch" aria-checked={dark} onClick={toggleTheme}>
      <span aria-hidden="true"><i /></span><b>{dark ? 'Dunkel' : 'Hell'}</b>
    </button>
  </section>
}

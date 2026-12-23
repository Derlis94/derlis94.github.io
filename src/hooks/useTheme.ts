import { useLayoutEffect, useState } from 'react'

type Theme = 'dark' | 'light'
const key = 'portfolio-theme'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem(key) === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(key, next)
    } catch {
      // La preferencia sigue vigente en memoria.
    }
  }
  return { theme, toggle }
}

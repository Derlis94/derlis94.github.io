import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  const Icon = dark ? Sun : Moon
  return (
    <button className="icon-button" onClick={toggle}
      aria-label={dark ? 'Activar tema claro' : 'Activar tema oscuro'}>
      <Icon size={20} aria-hidden />
    </button>
  )
}

import { Moon, Sun } from 'lucide-react'
import { uiCopy } from '../../data/nav'
import { useTheme } from '../../hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="pressable inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-fg"
      aria-label={isDark ? uiCopy.themeToLight : uiCopy.themeToDark}
    >
      {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  )
}

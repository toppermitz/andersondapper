'use client'

import { useTheme } from 'next-themes'
import { flushSync } from 'react-dom'
import { FiMoon, FiSun } from 'react-icons/fi'

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()

  function switchTheme() {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark'
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(next)
      return
    }

    const scene = new Image()
    scene.src = `/img/pixel/${next === 'dark' ? 'anoitecer' : 'manha'}.webp`
    document.startViewTransition(async () => {
      flushSync(() => setTheme(next))
      await scene.decode()
    })
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={switchTheme}
    >
      <FiSun className="light-option" aria-hidden="true" />
      <span className="sr-only light-option">Mudar para modo claro</span>
      <FiMoon className="dark-option" aria-hidden="true" />
      <span className="sr-only dark-option">Mudar para modo escuro</span>
    </button>
  )
}

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import Logo from './Logo'
import { MusicToggle } from './StoryPlayer'
import ThemeToggle from './ThemeToggle'

const links = [
  { id: 'inicio', label: 'Início' },
  { id: 'historia', label: 'Minha história' },
  { id: 'fora', label: 'Fora do trabalho' },
  { id: 'contato', label: 'Contato' },
]

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return

    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false)
    }

    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [menuOpen])

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id))

    function update() {
      setScrolled(window.scrollY > 12)
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = sections.findLast((section) =>
        section && (atBottom || section.getBoundingClientRect().top <= window.innerHeight * 0.35)
      )
      setActive(current?.id ?? '')
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  return (
    <header
      ref={header}
      className="site-header"
      data-solid={scrolled || menuOpen}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <div className="wrap header-inner">
        <Link href="/#inicio" className="home-link" aria-label="Anderson Dapper, início" onClick={() => setMenuOpen(false)}>
          <Logo />
        </Link>
        <div className="header-actions">
          <MusicToggle />
          <ThemeToggle />
          <button
            type="button"
            ref={menuButton}
            className="menu-button"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="navigation"
            onClick={(event) => {
              event.currentTarget.focus()
              setMenuOpen(!menuOpen)
            }}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
        <nav id="navigation" className="site-nav" aria-label="Seções" data-open={menuOpen}>
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`/#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

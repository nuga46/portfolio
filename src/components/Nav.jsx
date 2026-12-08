import { useEffect, useState } from 'react'
import { sections } from '../data/profile'
import { useLanguage } from '../i18n'
import { MenuIcon } from './Icons'
import LanguageSwitcher from './LanguageSwitcher'

export default function Nav() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
        solid ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-mono text-sm font-medium" aria-label={t.nav.backToTop}>
          <span className="text-accent">~</span>/fadhil
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent motion-reduce:animate-none" />
        </a>

        <nav aria-label={t.nav.mainLabel} className="flex items-center gap-3">
          <ul className="hidden items-center gap-1 font-mono text-sm lg:flex">
            {sections.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="rounded-md px-3 py-2 text-muted transition-colors hover:bg-panel hover:text-fg"
                >
                  <span className="text-accent">0{i + 1}.</span> {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>

          <LanguageSwitcher className="lg:ml-3" />

          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <MenuIcon open={menuOpen} className="size-5" />
          </button>
        </nav>
      </div>

      {menuOpen && (
        <ul id="menu-mobile" className="container-page grid gap-1 pb-5 font-mono text-sm lg:hidden">
          {sections.map((id, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-3 py-3 text-muted hover:bg-panel hover:text-fg"
              >
                <span className="text-accent">0{i + 1}.</span> {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

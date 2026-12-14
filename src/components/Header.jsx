import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import wordmark from '../assets/wordmark.svg'
import { APP, SITE, calculatorLink, navLinks } from '../data.js'
import MenuButton from './MenuButton.jsx'
import MobileMenu from './MobileMenu.jsx'

function Chevron() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        solid ? 'border-line bg-ink/85 backdrop-blur-md' : 'border-transparent bg-ink'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1296px] items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-7">
          <a href={SITE} aria-label="Monetunes home">
            <img src={wordmark} alt="Monetunes" width="151" height="28" className="h-7 w-auto" />
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-1 px-3 py-2 text-[15px] text-muted transition-colors hover:text-white"
              >
                {link.label}
                {link.hasMenu && <Chevron />}
              </a>
            ))}
            <a
              href={calculatorLink.href}
              className="ml-2 rounded border border-brand/40 px-2.5 py-1 text-[15px] font-medium text-brand transition-colors hover:border-brand hover:bg-brand/10"
            >
              {calculatorLink.label}
            </a>
          </nav>
        </div>

        <div className="hidden items-center text-sm lg:flex">
          <button className="rounded bg-brand px-3.5 py-2 font-semibold transition-colors hover:bg-brand-hover">
            Book a demo
          </button>
          <span className="mx-3 h-9 w-px bg-line" />
          <a href={`${APP}/login`} className="px-3 py-2 text-muted/80 hover:text-white">
            Sign in
          </a>
          <a href={`${APP}/signup`} className="px-3 py-2 text-muted/80 hover:text-white">
            Sign up
          </a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <a href={`${APP}/signup`} className="rounded-md border border-line px-3 py-2 text-sm font-semibold hover:border-white/30">
            Sign up
          </a>
          <MenuButton open={menuOpen} onClick={() => setMenuOpen(!menuOpen)} />
        </div>
      </div>

      <AnimatePresence>{menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}</AnimatePresence>
    </header>
  )
}

import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from './Logo'
import { Button } from './Button'
import { LanguageSelect } from './LanguageSelect'
import { LEAGUE_HUB_URL, TICKETS_URL, t, type Lang } from './i18n'
import type { Page } from './types'

const LINKS: { page: Page; key: 'home' | 'about' | 'game' | 'news' | 'media' }[] = [
  { page: 'home', key: 'home' },
  { page: 'about', key: 'about' },
  { page: 'game', key: 'game' },
  { page: 'news', key: 'news' },
  { page: 'media', key: 'media' },
]

export function SiteNav({
  current,
  lang = 'en',
  onLangChange,
  onNavigate,
}: {
  current: Page
  lang?: Lang
  onLangChange?: (l: Lang) => void
  onNavigate?: (p: Page) => void
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [open])

  const go = (p: Page) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    onNavigate?.(p)
  }
  const active = current === 'article' ? 'news' : current

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-charcoal/95 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8 xl:px-16">
        <a href="#home" onClick={go('home')} aria-label="NBCL home" className="shrink-0">
          <Logo />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map((l) => (
            <li key={l.page}>
              <a
                href={`#${l.page}`}
                onClick={go(l.page)}
                aria-current={active === l.page ? 'page' : undefined}
                className={`relative flex min-h-11 items-center whitespace-nowrap px-3 text-[14px] font-medium transition-colors duration-150 ${
                  active === l.page ? 'text-white' : 'text-white/65 hover:text-white'
                }`}
              >
                {t(lang, l.key)}
                {active === l.page && <span className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-yellow" />}
              </a>
            </li>
          ))}
          <li>
            <a
              href={LEAGUE_HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-1 whitespace-nowrap px-3 text-[14px] font-medium text-white/65 transition-colors duration-150 hover:text-white"
            >
              {t(lang, 'hub')}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-1 sm:gap-2">
          {/* <LanguageSelect lang={lang} onChange={onLangChange} /> */}
          {/* <span className="hidden sm:inline-flex">
            <Button variant="gold" href={TICKETS_URL} className="px-5!">
              {t(lang, 'tickets')}
            </Button>
          </span> */}
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
            className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="pattern-steps absolute inset-x-0 top-full border-b border-white/10 bg-charcoal lg:hidden"
          >
            <ul className="mx-auto flex max-w-[1280px] flex-col px-5 py-4 md:px-8">
              {LINKS.map((l) => (
                <li key={l.page}>
                  <a
                    href={`#${l.page}`}
                    onClick={go(l.page)}
                    aria-current={active === l.page ? 'page' : undefined}
                    className={`flex min-h-14 items-center border-b border-white/10 font-display text-[28px] font-bold uppercase tracking-wide ${
                      active === l.page ? 'text-yellow' : 'text-white'
                    }`}
                  >
                    {t(lang, l.key)}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={LEAGUE_HUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center gap-2 border-b border-white/10 font-display text-[28px] font-bold uppercase tracking-wide text-white"
                >
                  {t(lang, 'hub')} <ArrowUpRight className="size-6 text-yellow" aria-hidden />
                </a>
              </li>
              {/* <li className="pt-5">
                <Button variant="gold" href={TICKETS_URL} className="w-full">
                  {t(lang, 'tickets')}
                </Button>
              </li> */}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

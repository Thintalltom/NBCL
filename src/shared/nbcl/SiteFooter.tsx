import React, { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from './Logo'
import { LanguageSelect } from './LanguageSelect'
import { SOCIALS } from './SocialIcons'
import { LEAGUE_HUB_URL, SCHOOL_URL, WB2_URL, TICKETS_URL, t, type Lang } from './i18n'
import type { Page } from './types'

export function SiteFooter({
  lang = 'en',
  onLangChange,
  onNavigate,
}: {
  lang?: Lang
  onLangChange?: (l: Lang) => void
  onNavigate?: (p: Page) => void
}) {
  const [subscribed, setSubscribed] = useState(false)
  const go = (p: Page) => (e: React.MouseEvent) => {
    e.preventDefault()
    onNavigate?.(p)
  }
  const linkCls = 'inline-flex min-h-9 items-center gap-1 text-[14px] text-white/70 transition-colors duration-150 hover:text-white'

  return (
    <footer className="pattern-steps bg-charcoal text-white">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 xl:px-16">
        <p className="border-b border-white/10 py-12 font-display text-[40px] font-extrabold uppercase leading-[0.95] tracking-tight sm:text-[56px] md:py-16 lg:text-[72px]">
          <span className="block">Our community,</span>
          <span className="block text-yellow">Our league.</span>
        </p>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-white/60">
              Community basketball, played at the highest level Lagos has seen.
            </p>
            <ul className="mt-5 flex gap-1" aria-label="LBCL on social media">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LBCL on ${s.name}`}
                    className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors duration-150 hover:border-yellow hover:text-yellow"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45">Explore</h2>
            <ul className="mt-3 flex flex-col">
              {(['about', 'game', 'news', 'media', 'contact'] as const).map((p) => (
                <li key={p}>
                  <a href={`#${p}`} onClick={go(p)} className={linkCls}>
                    {t(lang, p)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45">League Hub</h2>
            <ul className="mt-3 flex flex-col">
              <li>
                <a href={LEAGUE_HUB_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  League <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </li>
              <li>
                <a href={SCHOOL_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  Secondary School Circuit <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </li>
              <li>
                <a href={WB2_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  WB2 <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </li>
              <li>
                <a href={WB2_URL} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  IBOA <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/45">Stay in the game</h2>
            {/* {subscribed ? (
              <p role="status" className="mt-4 rounded-xl bg-green/20 px-4 py-3 text-[14px] text-white">
                You’re in. Match-day news lands in your inbox every Friday.
              </p>
            ) : (
              <form
                className="mt-4 flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubscribed(true)
                }}
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="min-h-11 min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 text-[14px] text-white placeholder:text-white/40 focus:border-yellow focus:outline-none"
                />
                <button type="submit" className="min-h-11 shrink-0 rounded-full bg-green px-5 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-green-deep">
                  {t(lang, 'subscribe')}
                </button>
              </form>
            )} */}
            <ul className="mt-6 flex flex-col gap-2 text-[14px] text-white/70">
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-white/40" aria-hidden />
                <a href="mailto:lagosbasketballcommunityinfo@gmail.com" className="hover:text-white">Official Mail</a>
                {/* <span className="text-white/30">·</span> */}
                {/* <a href="mailto:lagosbasketballcommunityinfo@gmail.com" className="hover:text-white">Sponsorship</a> */}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-white/40" aria-hidden />
                <a href="tel:+2348141734132" className="hover:text-white">+234 814 173 4132</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-8 text-white/40" aria-hidden />
                First Bank Basketball & Games arena. T.A LAGBAJA CANTONMENT, IKEJA, LAGOS STATE.
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 py-6 text-[13px] text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 Lagos Basketball Community League. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-white">Privacy</a>
            <a href="#terms" className="hover:text-white">Terms</a>
            {/* <LanguageSelect lang={lang} onChange={onLangChange} up /> */}
          </div>
        </div>
      </div>
    </footer>
  )
}

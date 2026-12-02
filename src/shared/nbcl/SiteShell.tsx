import React from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { SiteNav } from './SiteNav'
import { SiteFooter } from './SiteFooter'
import type { Page, SiteProps } from './types'

/** Nav + gentle page fade-in + footer, shared by every LBCL screen. */
export function SiteShell({ page, lang = 'en', onLangChange, onNavigate, children }: SiteProps & { page: Page; children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div lang={lang === 'pcm' ? 'pcm' : lang} className="min-h-full overflow-x-clip bg-offwhite font-sans text-charcoal">
        <a href="#main" className="sr-only z-50 rounded-full bg-yellow px-4 py-2 font-semibold text-charcoal focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
          Skip to content
        </a>
        <SiteNav current={page} lang={lang} onLangChange={onLangChange} onNavigate={onNavigate} />
        <motion.main
          id="main"
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          {children}
        </motion.main>
        <SiteFooter lang={lang} onLangChange={onLangChange} onNavigate={onNavigate} />
      </div>
    </MotionConfig>
  )
}

export function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 md:px-8 xl:px-16 ${className}`}>{children}</div>
}

export function SectionTitle({
  children,
  sub,
  tone = 'dark',
  id,
}: {
  children: React.ReactNode
  sub?: string
  tone?: 'dark' | 'light'
  id?: string
}) {
  return (
    <div className="max-w-2xl">
      <h2 id={id} className={`font-display text-[30px] leading-[0.95] font-extrabold uppercase tracking-tight sm:text-[36px] lg:text-[44px] ${tone === 'light' ? 'text-white' : 'text-charcoal'}`}>
        {children}
      </h2>
      {sub && <p className={`mt-3 text-[16px] leading-relaxed ${tone === 'light' ? 'text-white/75' : 'text-charcoal/70'}`}>{sub}</p>}
    </div>
  )
}

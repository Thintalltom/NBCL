import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { SiteShell, Container } from '../shared/nbcl/SiteShell'
import { NewsCard } from '../shared/nbcl/cards'
import { Reveal } from '../shared/nbcl/Reveal'
import { ARTICLES } from '../shared/nbcl/data'
import { t, type Lang } from '../shared/nbcl/i18n'
import type { SiteProps } from '../shared/nbcl/types'

type Props = Partial<typeof args> & SiteProps

export default function News(props: Props) {
  const { lang, category, onLangChange, onNavigate } = { ...args, ...props } as Props & { lang: Lang; category: string }
  const [cat, setCat] = useState(category)
  useEffect(() => setCat(category), [category])

  const [featured, ...rest] = ARTICLES
  const list = cat === 'All' ? rest : ARTICLES.filter((a) => a.category === cat)
  const open = (id: string) => onNavigate?.('article', id)

  return (
    <SiteShell page="news" lang={lang} onLangChange={onLangChange} onNavigate={onNavigate}>
      <section className="pattern-steps-dark border-b border-line">
        <Container className="pt-14 pb-10 md:pt-20 md:pb-14">
          <h1 className="font-display text-[44px] leading-[0.9] font-extrabold uppercase tracking-tight sm:text-[64px] lg:text-[80px]">
            {t(lang, 'news')}
          </h1>
          <p className="mt-3 max-w-lg text-[16px] text-charcoal/70">Stories from the court, the community and everywhere NBCL is played.</p>
        </Container>
      </section>

      {/* Featured */}
      {cat === 'All' && (
        <section aria-label="Featured story" className="pt-10 md:pt-14">
          <Container>
            <Reveal>
              <article className="group grid overflow-hidden rounded-2xl bg-charcoal text-white md:grid-cols-[1.4fr_1fr]">
                <button onClick={() => open(featured.id)} tabIndex={-1} aria-hidden className="overflow-hidden">
                  <img src={featured.src} alt="" className="aspect-[16/10] size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] md:aspect-auto" />
                </button>
                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                  <p className="text-[13px] text-white/60">
                    <span className="mr-2 rounded-full bg-yellow px-2.5 py-1 font-semibold text-charcoal">Featured</span>
                    {featured.category} · <time>{featured.date}</time>
                  </p>
                  <h2 className="mt-5 font-display text-[32px] leading-[1] font-extrabold uppercase sm:text-[40px]">
                    <button onClick={() => open(featured.id)} className="text-left hover:text-yellow">
                      {featured.title}
                    </button>
                  </h2>
                  <p className="mt-4 text-[16px] leading-relaxed text-white/75">{featured.excerpt}</p>
                  <button onClick={() => open(featured.id)} className="mt-auto inline-flex min-h-11 items-center self-start pt-6 text-[15px] font-semibold text-yellow underline-offset-4 hover:underline">
                    {t(lang, 'read')} →
                  </button>
                </div>
              </article>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Listing */}
      <section aria-label="All stories" className="py-10 md:py-16">
        <Container>
          <div role="tablist" aria-label="Filter by category" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={cat === c}
                onClick={() => setCat(c)}
                className={`min-h-11 shrink-0 rounded-full px-5 text-[14px] font-semibold transition-colors duration-150 ${
                  cat === c ? 'bg-charcoal text-white' : 'border border-charcoal/15 text-charcoal hover:bg-charcoal/5'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <motion.div layout className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((a) => (
                <motion.div
                  key={a.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  className="h-full"
                >
                  <NewsCard article={a} lang={lang} onOpen={() => open(a.id)} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {list.length === 0 && <p className="mt-10 text-charcoal/60">No stories in this category yet.</p>}
        </Container>
      </section>
    </SiteShell>
  )
}

export const args = {
  lang: 'en',
  category: 'All',
}

export const argTypes = {
  lang: { control: 'select', options: ['en', 'pcm', 'yo', 'ha', 'ig'] },
  category: { control: 'select', options: ['All', 'League', 'Community', 'Players', 'Match Day'] },
}

const CATEGORIES = ['All', 'League', 'Community', 'Players', 'Match Day']

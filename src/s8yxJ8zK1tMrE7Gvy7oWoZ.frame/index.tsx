import React from 'react'
import { ArrowLeft, Link2 } from 'lucide-react'

import { SiteShell, Container } from '../shared/nbcl/SiteShell'
import { NewsCard } from '../shared/nbcl/cards'
import { SOCIALS } from '../shared/nbcl/SocialIcons'
import { ARTICLES } from '../shared/nbcl/data'
import { ARTICLE_BODIES } from '../shared/nbcl/articleBodies'
import type { Lang } from '../shared/nbcl/i18n'
import type { SiteProps } from '../shared/nbcl/types'

type Props = Partial<typeof args> & SiteProps

export default function Article(props: Props) {
  const { lang, articleId, onLangChange, onNavigate } = { ...args, ...props } as Props & { lang: Lang; articleId: string }
  const a = ARTICLES.find((x) => x.id === articleId) ?? ARTICLES[0]
  const { body, quote } = ARTICLE_BODIES[a.id] ?? { body: [a.excerpt] }
  const related = ARTICLES.filter((x) => x.id !== a.id).slice(0, 3)

  return (
    <SiteShell page="article" lang={lang} onLangChange={onLangChange} onNavigate={onNavigate}>
      <article>
        <Container className="pt-8 md:pt-12">
          <button onClick={() => onNavigate?.('news')} className="inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold text-charcoal/70 hover:text-charcoal">
            <ArrowLeft className="size-4" aria-hidden /> All news
          </button>
          <header className="mx-auto mt-6 max-w-3xl">
            <p className="text-[13px] text-muted">
              <span className="font-semibold text-green">{a.category}</span> · <time>{a.date}</time> · {a.readTime}
            </p>
            <h1 className="mt-3 font-display text-[38px] leading-[0.95] font-extrabold uppercase tracking-tight sm:text-[52px] lg:text-[60px]">
              {a.title}
            </h1>
            <p className="mt-5 text-[18px] leading-relaxed text-charcoal/75">{a.excerpt}</p>
          </header>
        </Container>

        <Container className="mt-10">
          <img src={a.src} alt={a.alt} className="aspect-[16/10] w-full rounded-2xl object-cover md:aspect-[2/1]" />
        </Container>

        <Container className="py-10 md:py-16">
          <div className="mx-auto grid max-w-3xl gap-10 md:grid-cols-[1fr_44px]">
            <div className="space-y-5 text-[17px] leading-[1.75] text-charcoal/85">
              {body.map((p, i) => (
                <React.Fragment key={i}>
                  <p>{p}</p>
                  {quote && i === 0 && (
                    <blockquote className="my-8 border-l-4 border-green py-1 pl-6">
                      <p className="font-display text-[26px] leading-[1.15] font-bold text-charcoal sm:text-[30px]">“{quote.text}”</p>
                      <footer className="mt-3 text-[14px] text-charcoal/60">— {quote.by}</footer>
                    </blockquote>
                  )}
                </React.Fragment>
              ))}
            </div>
            <aside aria-label="Share" className="order-first flex gap-2 md:order-none md:sticky md:top-24 md:flex-col md:self-start">
              {SOCIALS.slice(0, 2).map((s) => (
                <a key={s.name} href={s.href} aria-label={`Share on ${s.name}`} className="grid size-11 place-items-center rounded-full border border-charcoal/15 text-charcoal/70 hover:bg-charcoal hover:text-white">
                  {s.icon}
                </a>
              ))}
              {/* <button aria-label="Copy link" className="grid size-11 place-items-center rounded-full border border-charcoal/15 text-charcoal/70 hover:bg-charcoal hover:text-white">
                <Link2 className="size-[18px]" />
              </button> */}
            </aside>
          </div>
        </Container>
      </article>

      <section aria-labelledby="more" className="border-t border-line bg-white py-14 md:py-20">
        <Container>
          <h2 id="more" className="font-display text-[30px] font-extrabold uppercase sm:text-[36px]">More from LBCL</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {related.map((r) => (
              <NewsCard key={r.id} article={r} lang={lang} onOpen={() => onNavigate?.('article', r.id)} />
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  )
}

export const args = {
  lang: 'en',
  articleId: 'season-launch',
}

export const argTypes = {
  lang: { control: 'select', options: ['en', 'pcm', 'yo', 'ha', 'ig'] },
  articleId: { control: 'select', options: ['season-launch', 'youth-clinic', 'buzzer-beater', 'aisha-bello', 'street-nights', 'coaches'] },
}

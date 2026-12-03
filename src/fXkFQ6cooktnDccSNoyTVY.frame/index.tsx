import React from 'react'
import { motion } from 'framer-motion'

import { SiteShell, Container, SectionTitle } from '../shared/nbcl/SiteShell'
import { Button } from '../shared/nbcl/Button'
import { MatchCard } from '../shared/nbcl/MatchCard'
import { SlideCarousel } from '../shared/nbcl/SlideCarousel'
import { SnapCarousel } from '../shared/nbcl/SnapCarousel'
import { PlayerCard, NewsCard } from '../shared/nbcl/cards'
import { Reveal } from '../shared/nbcl/Reveal'
import { ARTICLES, COMMUNITY, ENERGY_SLIDES, IMG, PLAYERS, SPONSORS } from '../shared/nbcl/data'
import heroBg from '../assets/BGIMG.jpg'
import heroBg2 from '../assets/BG2.jpg'
import { TICKETS_URL, t, type Lang } from '../shared/nbcl/i18n'
import type { SiteProps } from '../shared/nbcl/types'

type Props = Partial<typeof args> & SiteProps

const ease = [0.23, 1, 0.32, 1] as const

export default function Home(props: Props) {
  const { lang, onLangChange, onNavigate } = { ...args, ...props } as Props & { lang: Lang }

  return (
    <SiteShell page="home" lang={lang} onLangChange={onLangChange} onNavigate={onNavigate}>
      {/* 1 — Hero */}
      <section aria-labelledby="hero-title" className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-charcoal md:min-h-[720px]">
        <img
          src={heroBg}
          alt="A player in green rises for a one-handed dunk in front of a packed Lagos arena"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 size-full object-cover object-[62%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-charcoal/55" />
        <div className="absolute inset-y-0 left-0 -z-10 w-full bg-charcoal/35 md:w-3/5" />

        <Container className="pt-24 pb-24 md:pb-32">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            className="max-w-3xl"
          >
            <motion.h1
              id="hero-title"
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.3, ease }}
              className="font-display text-[44px] leading-[0.9] font-extrabold uppercase tracking-tight text-white sm:text-[64px] lg:text-[80px]"
            >
              <span className="block">{t(lang, 'heroA')}</span>
              <span className="block text-yellow">{t(lang, 'heroB')}</span>
            </motion.h1>
            <motion.p
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.3, ease }}
              className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/85 sm:text-[17px]"
            >
              {t(lang, 'heroSub')}
            </motion.p>
            <motion.div
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.3, ease }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              {/* <Button variant="gold" href={TICKETS_URL}>{t(lang, 'tickets')}</Button> */}
              <Button variant="outline-light" onClick={() => onNavigate?.('game')}>{t(lang, 'explore')}</Button>
            </motion.div>
          </motion.div>
        </Container>

        {/* Stepped colour bar, after the blocks of the NBCL mark */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-2">
          <span className="flex-[6] bg-green" />
          <span className="flex-[2] bg-red" />
          <span className="flex-[2] bg-yellow" />
          <span className="flex-1 bg-blue" />
        </div>
      </section>

      {/* 2 — Upcoming game */}
      {/* <section aria-label="Upcoming game" className="relative z-10">
        <Container className="-mt-14 md:-mt-20">
          <Reveal>
            <MatchCard lang={lang} />
          </Reveal>
        </Container>
      </section> */}

      {/* 3 — About */}
      <section aria-labelledby="about-title" className="py-14 md:py-24">
        <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionTitle id="about-title">More than basketball. This is our culture.</SectionTitle>
            <p className="mt-5 text-[16px] leading-relaxed text-charcoal/75 sm:text-[17px]">
              LBCL started on the outdoor courts of Lagos, where the talent was always there and the stage wasn’t.
              Today we give Nigerian players a professional platform close to home with real seasons, real crowds
              and a path from the street court to the national team.
            </p>
            {/* <p className="mt-4 text-[16px] leading-relaxed text-charcoal/75 sm:text-[17px]">
              Every game funds youth clinics, coaching and community courts in the neighbourhoods our teams represent.
            </p> */}
            <div className="mt-8">
              <Button variant="green" onClick={() => onNavigate?.('about')}>{t(lang, 'learn')}</Button>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="relative">
            <img
              src={heroBg2}
              alt="Young players stack hands in a team huddle on an outdoor Lagos court at sunset"
              className="aspect-[4/5] w-full rounded-2xl object-cover md:aspect-[5/6]"
            />  
            <span aria-hidden className="absolute -bottom-3 -left-3 hidden size-16 rounded-lg bg-green md:block" />
            <span aria-hidden className="absolute -bottom-3 left-14 hidden size-8 rounded-md bg-yellow md:block" />
          </Reveal>
        </Container>
      </section>

      {/* 4 — Feel the energy */}
      <section aria-labelledby="energy-title" className="pattern-steps bg-green-deep py-14 md:py-24">
        <Container>
          <Reveal>
            <SectionTitle id="energy-title" tone="light" sub="Experience the passion, the players and the atmosphere of Nigerian basketball.">
              Feel the energy.
            </SectionTitle>
          </Reveal>
          <Reveal className="mt-8 md:mt-10">
            <SlideCarousel slides={ENERGY_SLIDES} label="Feel the energy photo gallery" onOpen={() => onNavigate?.('media')} />
          </Reveal>
        </Container>
      </section>

      {/* 5 — Player spotlight */}
      {/* <section aria-labelledby="players-title" className="py-14 md:py-24">
        <Container>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
            <SectionTitle id="players-title">The stars of our game.</SectionTitle>
          </Reveal>
          <SnapCarousel label="Player spotlight" itemClassName="w-[78%] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]">
            {PLAYERS.map((p) => (
              <PlayerCard key={p.name + p.number} player={p} lang={lang} />
            ))}
          </SnapCarousel>
        </Container>
      </section> */}

      {/* 6 — Where Nigeria watches */}
      {/* <section aria-labelledby="watch-title" className="bg-charcoal py-14 md:py-24">
        <Container>
          <Reveal className="mb-8 md:mb-10">
            <SectionTitle id="watch-title" tone="light" sub="From the courts to the streets, basketball brings us together.">
              Where Lagosians watches.
            </SectionTitle>
          </Reveal>
          <SnapCarousel label="Where Nigeria watches" tone="light" itemClassName="w-[88%] md:w-[calc(66%-12px)] lg:w-[calc(55%-12px)]">
            {COMMUNITY.map((c) => (
              <figure key={c.caption} className="group">
                <div className="overflow-hidden rounded-2xl">
                  <img src={c.src} alt={c.alt} className="aspect-[16/10] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
                </div>
                <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="text-[16px] font-medium text-white">{c.caption}</span>
                  <span className="text-[13px] text-white/55">{c.place}</span>
                </figcaption>
              </figure>
            ))}
          </SnapCarousel>
        </Container>
      </section> */}

      {/* 7 — Latest + sponsors (footer follows from the shell) */}
      <section aria-labelledby="latest-title" className="py-14 md:py-24">
        <Container>
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle id="latest-title">The latest from LBCL.</SectionTitle>
            <Button variant="outline-dark" onClick={() => onNavigate?.('news')}>All news</Button>
          </Reveal>
          <div className="mt-8 grid gap-10 md:mt-10 md:grid-cols-3 md:gap-8">
            {ARTICLES.slice(0, 3).map((a, i) => (
              <Reveal key={a.id} delay={i * 0.05} className="h-full">
                <NewsCard article={a} lang={lang} onOpen={() => onNavigate?.('article', a.id)} />
              </Reveal>
            ))}
          </div>

          {/* <div className="mt-16 border-t border-line pt-8 md:mt-20">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
              <h2 className="shrink-0 text-[13px] font-semibold text-muted">Sponsors &amp; partners</h2>
              <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
                {SPONSORS.map((s) => (
                  <li key={s} className="flex h-10 items-center justify-center rounded-md text-center font-display text-[17px] leading-tight font-bold uppercase tracking-wide text-charcoal/45">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div> */}
        </Container>
      </section>
    </SiteShell>
  )
}

export const args = {
  lang: 'en',
}

export const argTypes = {
  lang: { control: 'select', options: ['en', 'pcm', 'yo', 'ha', 'ig'] },
}

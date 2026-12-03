// import React from 'react'
import { ArrowUpRight } from 'lucide-react'

import { SiteShell, Container, SectionTitle } from '../shared/nbcl/SiteShell'
import { PageHeader } from '../shared/nbcl/PageHeader'
import { Button } from '../shared/nbcl/Button'
import { Reveal } from '../shared/nbcl/Reveal'
import { IMG } from '../shared/nbcl/data'
import { LEAGUE_HUB_URL, TICKETS_URL, t, type Lang } from '../shared/nbcl/i18n'
import type { SiteProps } from '../shared/nbcl/types'
import TeamImage3 from '../assets/TeamImage3.jpg'
import GameRule from '../assets/GameRule.jpg'
type Props = Partial<typeof args> & SiteProps

export default function TheGame(props: Props) {
  const { lang, onLangChange, onNavigate } = { ...args, ...props } as Props & { lang: Lang }

  return (
    <SiteShell page="game" lang={lang} onLangChange={onLangChange} onNavigate={onNavigate}>
      <PageHeader
        title="The game, the LBCL way."
        sub="Eight Lagos franchises. Fourteen weeks of regular season. One title. Here’s how it all works."
        image={TeamImage3}
        alt="A player in red drives past a defender in blue"
      />

      {/* Overview */}
      <section aria-labelledby="overview" className="py-14 md:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <Reveal>
              <SectionTitle id="overview">Competition overview.</SectionTitle>
              <p className="mt-5 text-[16px] leading-relaxed text-charcoal/75 sm:text-[17px]">
                LBCL is Nigeria’s community-rooted professional basketball league. Every franchise represents a real
                Lagos neighbourhood, fields a roster built around local players and plays its home games in front of
                the people it represents. Games are fast, physical and played to FIBA rules.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <dl className="grid grid-cols-2 border-t border-l border-line">
                {FACTS.map(([n, l]) => (
                  <div key={l} className="border-r border-b border-line p-5">
                    <dt className="text-[13px] text-charcoal/60">{l}</dt>
                    <dd className="mt-1 font-display text-[40px] leading-none font-extrabold text-green">{n}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section aria-labelledby="how" className="pattern-steps bg-green-deep py-14 text-white md:py-24">
        <Container>
          <Reveal>
            <SectionTitle id="how" tone="light" sub="One season, four stages, from opening tip to the championship.">
              How the league works.
            </SectionTitle>
          </Reveal>
          <ol className="mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            {STAGES.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <li className="border-t-2 border-yellow/70 pt-5">
                  <span className="font-display text-[15px] font-bold text-yellow">Stage {i + 1}</span>
                  <h3 className="mt-1 font-display text-[26px] leading-tight font-bold uppercase">{s.title}</h3>
                  <p className="mt-1 text-[13px] font-semibold text-white/60">{s.when}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Rules */}
      <section aria-labelledby="rules" className="py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <Reveal>
            <SectionTitle id="rules" sub="LBCL follows FIBA rules, with a few league-specific additions to keep it local and competitive.">
              Rules &amp; format.
            </SectionTitle>
            <img src={GameRule} alt="A coach draws up a play during a timeout" className="mt-8 hidden aspect-[4/5] w-full rounded-2xl object-cover lg:block" />
          </Reveal>
          <dl className="divide-y divide-line border-y border-line">
            {RULES.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-5 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-[15px] leading-relaxed text-charcoal/70">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Season */}
      <section aria-labelledby="season" className="bg-white py-14 md:py-24">
        <Container className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionTitle id="season">Season 3 · 2027/28.</SectionTitle>
            <p className="mt-5 text-[16px] leading-relaxed text-charcoal/75 sm:text-[17px]">
              Games run every Friday evening and Saturday afternoon.
               {/* from October to March. Tickets start at ₦2,000,
              and students with a valid ID get in free to regular-season games. */}
            </p>
            {/* <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="green" href={TICKETS_URL}>{t(lang, 'tickets')}</Button>
            </div> */}
          </Reveal>
          <Reveal delay={0.06}>
            <h3 className="text-[13px] font-semibold text-muted">Venue</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {VENUES.map((v) => (
                <li key={v.name} className="flex items-baseline justify-between gap-4 py-4">
                  <span className="font-medium">{v.name}</span>
                  <span className="shrink-0 text-[14px] text-charcoal/60">{v.area}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* League Hub handoff */}
      <section aria-labelledby="hub" className="py-14 md:py-20">
        <Container>
          <div className="pattern-steps flex flex-col gap-8 rounded-2xl bg-charcoal p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-14">
            <div className="max-w-xl">
              <h2 id="hub" className="font-display text-[32px] leading-[0.95] font-extrabold uppercase sm:text-[44px]">
                Fixtures, results &amp; standings live on the League Hub.
              </h2>
              <p className="mt-3 text-[16px] text-white/70">
                Every score, table and box score is updated in real time on LBCL’s official competition site.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Button variant="gold" href={LEAGUE_HUB_URL} external>
                Open {t(lang, 'hub')}
              </Button>
              <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
                {['Fixtures', 'Results', 'Standings', 'Teams'].map((l) => (
                  <li key={l}>
                    <a href={`${LEAGUE_HUB_URL}/${l.toLowerCase()}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-white/75 hover:text-white">
                      {l} <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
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

const FACTS: [string, string][] = [
  ['4', 'Matches per week'],
  ['14', 'Regular-season games each'],
  ['4', 'Teams reach the playoffs'],
  // ['₦2k', 'Tickets from'],
]

const STAGES = [
  { title: 'Preseason', when: 'September', text: 'Open trials and the LBCL Draft, where franchises pick from the best community and university players.' },
  { title: 'Regular season', when: 'October – February', text: 'Each team plays 14 games, home and away. Two points for a win, one for a loss.' },
  { title: 'Playoffs', when: 'March', text: 'The top four meet in best-of-three semi-finals. Higher seed hosts games one and three.' },
  { title: 'Finals', when: 'Late March', text: 'A single championship game at Teslim Balogun Stadium, the biggest night of the LBCL year.' },
]

const RULES: [string, string][] = [
  ['Game length', 'Four 10-minute quarters, with five-minute overtime periods.'],
  ['Shot clock', '24 seconds, reset to 14 after an offensive rebound.'],
  ['Roster', '12 players per team; at least 10 must be eligible to represent Nigeria.'],
  ['Homegrown rule', 'Two players aged 23 or under must be on court for at least 20 minutes per game.'],
  ['Fouls', 'Five personal fouls and a player fouls out; team bonus from the fifth foul each quarter.'],
  ['Officiating', 'Three FIBA-certified referees per game, with replay review in the final two minutes.'],
]

const VENUES = [
  { name: 'First Bank Basketball & Games arena.', area: 'T.A LAGBAJA CANTONMENT, IKEJA' },
  // { name: 'Mobolaji Johnson Arena', area: 'Onikan' },
  // { name: 'Ikorodu Township Sports Centre', area: 'Ikorodu' },
  // { name: 'Lekki Phase 1 Community Court', area: 'Lekki' },
]

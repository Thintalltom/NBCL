import React from 'react'

import { SiteShell, Container, SectionTitle } from '../shared/nbcl/SiteShell'
import { PageHeader } from '../shared/nbcl/PageHeader'
import { Button } from '../shared/nbcl/Button'
import { Reveal } from '../shared/nbcl/Reveal'
import { IMG } from '../shared/nbcl/data'
import { TICKETS_URL, t, type Lang } from '../shared/nbcl/i18n'
import type { SiteProps } from '../shared/nbcl/types'
import Coach from '../assets/CoashAction1.jpg'
type Props = Partial<typeof args> & SiteProps

export default function About(props: Props) {
  const { lang, onLangChange, onNavigate } = { ...args, ...props } as Props & { lang: Lang }

  return (
    <SiteShell page="about" lang={lang} onLangChange={onLangChange} onNavigate={onNavigate}>
      <PageHeader
        title="Our community, Our league."
        sub="A New Era Of Semi-Professional Basketball  Has Began In Lagos With Arrival Of The Lagos Basketball Community League "
        image={IMG.court}
        alt="An indoor Nigerian arena lit before a game"
      />

      {/* Story */}
      <section aria-labelledby="story" className="py-14 md:py-24">
        <Container className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionTitle id="story">A NEW ERA OF SEMI-PROFESSIONAL BASKETBALL</SectionTitle>
            <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-charcoal/75 sm:text-[17px]">
              <p>
              The  Biggest & Fastest Growing  Basketball  League In  Sub-Saharan Africa. Lbcl Is A Two Tier Basketball  League With Over 300 Players  Participating  In Both Leagues  Lbcl  Super League And The B League 
              </p>
              <p> 
                The league boasts the youngest fan base in African professional sport, half under age 34, and one of the fastest-growing audiences in the country, 
With over 600000 online views of  over 1000 highlight reels from the over 70 games played this season
. This momentum reflects the  LBCL’s ability to deliver dynamic, thrilling gameplay while connecting deeply with a new generation of fans and expanding basketball’s cultural economic footprint  in the state and across .the country
              </p>
              {/* <p>
                We built the league so Nigeria’s best young players would not have to leave home to be seen. Today
                LBCL runs a full indoor season, pays its players, and puts every game in front of fans, scouts and
                cameras.
              </p> */}
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <ol className="border-l-2 border-green/25">
              {HISTORY.map((h) => (
                <li key={h.year} className="relative pb-7 pl-7 last:pb-0">
                  <span aria-hidden className="absolute top-1.5 -left-[7px] size-3 rounded-[3px] bg-green" />
                  <p className="font-display text-[26px] leading-none font-extrabold text-green">{h.year}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-charcoal/75">{h.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* Mission & vision */}
      <section aria-label="Mission and vision" className="pattern-steps bg-green-deep py-14 text-white md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-yellow">Our mission</h2>
            <p className="mt-4 font-display text-[30px] leading-[1.05] font-bold sm:text-[36px]">
              To give Lagosian basketball talent a professional, visible and sustainable home and to make every
              game a celebration for the community around it.
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-yellow">Our vision</h2>
            <p className="mt-4 font-display text-[30px] leading-[1.05] font-bold sm:text-[36px]">
              A Lagos where basketball is a weekend ritual in every city, and the path from local court to world
              stage runs through home.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Objectives */}
      <section aria-labelledby="objectives" className="py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal>
            <SectionTitle id="objectives" sub="The Lbcl Is  Privately Owned &  Organized  By The Lbcl Management  Ltd  This Marks A Major Investment  In The  Sport And Entertainment In Lagos State">
              What we’re here to do.
            </SectionTitle>
          </Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {OBJECTIVES.map((o) => (
              <li key={o.title} className="grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:gap-6">
                <h3 className="font-display text-[22px] leading-tight font-bold uppercase">{o.title}</h3>
                <p className="text-[15px] leading-relaxed text-charcoal/70">{o.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Clubs */}
      {/* <section aria-labelledby="clubs" className="pattern-steps bg-charcoal py-14 text-white md:py-24">
        <Container>
          <Reveal>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-yellow">LBCL Management Ltd</p>
            <p className="mt-4 max-w-3xl font-display text-[28px] leading-[1.1] font-bold sm:text-[36px]">
              The LBCL is privately owned and organised by LBCL Management Ltd — a major investment in sport and entertainment in Lagos State.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-3">
            {CLUBS.map((c) => (
              <Reveal key={c}>
                <li className="rounded-2xl border border-white/10 px-6 py-5">
                  <p className="font-display text-[20px] font-bold uppercase text-white">{c}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section> */}

      {/* Grassroots */}
      <section aria-labelledby="grassroots" className="bg-white py-14 md:py-24">
        <Container className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <Reveal className="md:order-2">
            <SectionTitle id="grassroots">Our commitment starts at the grassroots.</SectionTitle>
            <p className="mt-5 text-[16px] leading-relaxed text-charcoal/75 sm:text-[17px]">
           Lagos has the largest basketball  community  in any african city 
With over 60 active neighbourhood basketball playing communities in the state.
All this neighbourhood  basketball communities make up the lagos basketball  community  at large

            </p>
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {[
                ['300+', 'Players'],
                ['10', 'Clubs'],
               ['18', 'Seasons'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-[34px] leading-none font-extrabold text-green sm:text-[44px]">{n}</dd>
                  <dd className="mt-1.5 text-[13px] leading-snug text-charcoal/65">{l}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.06} className="md:order-1">
            <img src={Coach} alt="Three coaches standing" className="aspect-[4/3] w-full rounded-2xl object-cover md:aspect-[5/6]" />
          </Reveal>
        </Container>
      </section>

      {/* CTA */}
      {/* <section className="py-14 md:py-20">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-[30px] leading-[1] font-extrabold uppercase sm:text-[40px]">
            The best way to understand LBCL is to be in the building.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="green" href={TICKETS_URL}>{t(lang, 'tickets')}</Button>
            <Button variant="outline-dark" onClick={() => onNavigate?.('contact')}>Partner with us</Button>
          </div>
        </Container>
      </section> */}
    </SiteShell>
  )
}

export const args = {
  lang: 'en',
}

export const argTypes = {
  lang: { control: 'select', options: ['en', 'pcm', 'yo', 'ha', 'ig'] },
}

const HISTORY = [
  { year: '2026', text: 'LBCL was officially launched in September 18.' },
  // { year: '2023', text: 'The league moves indoors to Teslim Balogun Stadium and sells out its first final.' },
  // { year: '2024', text: 'Free youth clinics launch in Mushin and Ajegunle, run by league players.' },
  // { year: '2026', text: 'Becomes LBCL: eight franchises, paid rosters and a national expansion plan.' },
]

const OBJECTIVES = [
  { title: 'Showcase local talent', text: 'The LBCL is where High performance meets homegrown talent.' },
  { title: 'Timeline', text: 'Running from August through November, the LBCL’s season is a showcase of top basketball talent and a hub for fast-paced, high-energy fan excitement.' },
  // { title: 'Develop the pathway', text: 'Connect youth clinics, school programmes and franchise academies into one clear route to the pro game.' },
  // { title: 'Invest in communities', text: 'Reinvest in courts, coaching and equipment in the neighbourhoods our teams carry the names of.' },
  { title: 'Build a sustainable league', text: 'The leagues eligibility  rules the league is 100% is home grown  talent from community Basketball  ACADEMIES, the highest concentration of domestic talent in any professional sports league in the country' },
]

const CLUBS = [
  'Unilag Phoenix Basketball Club',
  'Yaba Tigers Basketball Club',
  'Lekki Thunder',
]

import React from 'react'
import { CalendarDays, MapPin } from 'lucide-react'
import { NEXT_GAME } from './data'
import { TeamCrest } from './TeamCrest'
import { Button } from './Button'
import { LEAGUE_HUB_URL, TICKETS_URL, t, type Lang } from './i18n'

export function MatchCard({ lang = 'en' }: { lang?: Lang }) {
  const g = NEXT_GAME
  return (
    <article
      aria-labelledby="next-game-title"
      className="rounded-2xl border border-line bg-white p-5 shadow-[0_18px_48px_-24px_rgba(23,26,29,0.35)] sm:p-7 lg:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="next-game-title" className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-green">
          <span className="size-2 rounded-full bg-red" aria-hidden />
          {t(lang, 'nextGame')} · {g.round}
        </h2>
        <p className="text-[13px] text-muted">{g.dateShort} · {g.time}</p>
      </div>

      <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto]">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left">
            <TeamCrest team={g.home} />
            <div>
              <p className="font-display text-[22px] leading-none font-bold uppercase sm:text-[28px]">{g.home.name}</p>
              <p className="mt-1 text-[13px] text-muted">Home</p>
            </div>
          </div>
          <span className="font-display text-[22px] font-bold text-muted sm:text-[28px]">VS</span>
          <div className="flex flex-col items-center gap-3 text-center sm:flex-row-reverse sm:text-right">
            <TeamCrest team={g.away} />
            <div>
              <p className="font-display text-[22px] leading-none font-bold uppercase sm:text-[28px]">{g.away.name}</p>
              <p className="mt-1 text-[13px] text-muted">Away</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
          <Button variant="green" href={TICKETS_URL}>{t(lang, 'tickets')}</Button>
          <Button variant="outline-dark" href={`${LEAGUE_HUB_URL}/fixtures`} external>
            {t(lang, 'fixtures')}
          </Button>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 text-[14px] text-charcoal/75 sm:flex-row sm:gap-6">
        <span className="flex items-center gap-2">
          <CalendarDays className="size-4 text-green" aria-hidden />
          {g.date}, {g.time}
        </span>
        <span className="flex items-center gap-2">
          <MapPin className="size-4 text-green" aria-hidden />
          {g.venue}, {g.city}
        </span>
      </div>
    </article>
  )
}

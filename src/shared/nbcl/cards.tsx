import React, { useState } from 'react'
import type { Article } from './data'
import { t, type Lang } from './i18n'

export function PlayerCard({
  player,
  lang = 'en',
}: {
  player: { name: string; team: string; number: number; position: string; src: string; accent: string }
  lang?: Lang
}) {
  const [loaded, setLoaded] = useState(false)
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
        {!loaded && <div className="absolute inset-0 animate-pulse bg-charcoal/30" />}
        <img
          src={player.src}
          alt={`Portrait of ${player.name}`}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`size-full object-cover object-top transition-all duration-500 ease-out group-hover:scale-[1.03] ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <span
          className="absolute top-3 left-3 grid h-12 min-w-12 place-items-center rounded-lg px-2 font-display text-[28px] font-extrabold"
          style={{ background: player.accent, color: player.accent === '#F4C542' ? '#171A1D' : '#fff' }}
        >
          {player.number}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[24px] leading-tight font-bold uppercase">{player.name}</h3>
        <p className="mt-1 text-[14px] text-charcoal/70">
          {player.team} · {player.position}
        </p>
        <a href="#profile" className="mt-auto inline-flex min-h-11 items-center pt-3 text-[14px] font-semibold text-green underline-offset-4 hover:underline">
          {t(lang, 'profile')} →
        </a>
      </div>
    </article>
  )
}

export function NewsCard({ article, lang = 'en', onOpen }: { article: Article; lang?: Lang; onOpen?: () => void }) {
  return (
    <article className="group flex h-full flex-col">
      <button onClick={onOpen} className="block overflow-hidden cursor-pointer rounded-xl text-left" aria-label={article.title} tabIndex={-1}>
        <img
          src={article.src}
          alt={article.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[3/2] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </button>
      <p className="mt-4 text-[13px] text-muted">
        <span className="font-semibold text-green">{article.category}</span> · <time>{article.date}</time>
      </p>
      <h3 className="mt-2 font-display text-[24px] leading-[1.1] font-bold">
        <button onClick={onOpen} className="text-left cursor-pointer hover:text-green">
          {article.title}
        </button>
      </h3>
      <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-charcoal/70">{article.excerpt}</p>
      <button onClick={onOpen} className="mt-auto cursor-pointer inline-flex min-h-11 items-center self-start pt-2 text-[14px] font-semibold text-green underline-offset-4 hover:underline">
        {t(lang, 'read')} →
      </button>
    </article>
  )
}

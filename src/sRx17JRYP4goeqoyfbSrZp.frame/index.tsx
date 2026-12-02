import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react'

import { SiteShell, Container, SectionTitle } from '../shared/nbcl/SiteShell'
import { Reveal } from '../shared/nbcl/Reveal'
import { IMG } from '../shared/nbcl/data'
import { t, type Lang } from '../shared/nbcl/i18n'
import type { SiteProps } from '../shared/nbcl/types'

type Props = Partial<typeof args> & SiteProps

export default function Media(props: Props) {
  const { lang, filter, onLangChange, onNavigate } = { ...args, ...props } as Props & { lang: Lang; filter: string }
  const [tab, setTab] = useState(filter)
  const [lightbox, setLightbox] = useState<number | null>(null)
  useEffect(() => setTab(filter), [filter])

  const photos = tab === 'All' ? PHOTOS : PHOTOS.filter((p) => p.tag === tab)
  const step = (d: number) => setLightbox((i) => (i === null ? i : (i + d + photos.length) % photos.length))

  useEffect(() => {
    if (lightbox === null) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  })

  return (
    <SiteShell page="media" lang={lang} onLangChange={onLangChange} onNavigate={onNavigate}>
      {/* Featured video */}
      <section aria-labelledby="media-title" className="pattern-steps bg-charcoal pb-14 text-white md:pb-20">
        <Container className="pt-14 md:pt-20">
          <h1 id="media-title" className="font-display text-[44px] leading-[0.9] font-extrabold uppercase tracking-tight sm:text-[64px] lg:text-[80px]">
            {t(lang, 'media')}
          </h1>
          <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[1.7fr_1fr]">
            <VideoTile v={VIDEOS[0]} large />
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {VIDEOS.slice(1).map((v) => (
                <li key={v.title}>
                  <VideoTile v={v} />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section aria-labelledby="gallery" className="py-14 md:py-20">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionTitle id="gallery">Photo gallery.</SectionTitle>
            <div role="tablist" aria-label="Filter photos" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
              {TAGS.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={tab === c}
                  onClick={() => setTab(c)}
                  className={`min-h-11 shrink-0 rounded-full px-5 text-[14px] font-semibold transition-colors duration-150 ${
                    tab === c ? 'bg-charcoal text-white' : 'border border-charcoal/15 hover:bg-charcoal/5'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {photos.map((p, i) => (
              <li key={p.src + p.tag} className="mb-5 break-inside-avoid">
                <Reveal>
                  <button onClick={() => setLightbox(i)} className="group block w-full overflow-hidden rounded-xl text-left" aria-label={`Open photo: ${p.alt}`}>
                    <img src={p.src} alt={p.alt} className={`w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${p.ratio}`} />
                  </button>
                  <p className="mt-2 flex justify-between text-[13px] text-charcoal/60">
                    <span>{p.caption}</span>
                    <span className="font-semibold text-green">{p.tag}</span>
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <AnimatePresence>
        {lightbox !== null && photos[lightbox] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex flex-col bg-charcoal/95 p-4 sm:p-8"
            onClick={() => setLightbox(null)}
          >
            <div className="flex justify-end">
              <button aria-label="Close" onClick={() => setLightbox(null)} className="grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <X className="size-5" />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center gap-4" onClick={(e) => e.stopPropagation()}>
              <button aria-label="Previous photo" onClick={() => step(-1)} className="hidden size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid">
                <ArrowLeft className="size-5" />
              </button>
              <motion.figure
                key={photos[lightbox].src}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="flex max-h-full min-w-0 flex-col items-center"
              >
                <img src={photos[lightbox].src} alt={photos[lightbox].alt} className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain" />
                <figcaption className="mt-3 text-center text-[14px] text-white/80">{photos[lightbox].caption}</figcaption>
              </motion.figure>
              <button aria-label="Next photo" onClick={() => step(1)} className="hidden size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:grid">
                <ArrowRight className="size-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SiteShell>
  )
}

export const args = {
  lang: 'en',
  filter: 'All',
}

export const argTypes = {
  lang: { control: 'select', options: ['en', 'pcm', 'yo', 'ha', 'ig'] },
  filter: { control: 'select', options: ['All', 'Action', 'Players', 'Match Day', 'Community'] },
}

function VideoTile({ v, large }: { v: (typeof VIDEOS)[number]; large?: boolean }) {
  return (
    <a href="https://youtube.com/@LBCL" target="_blank" rel="noopener noreferrer" className="group block">
      <div className="relative overflow-hidden rounded-xl bg-black">
        <img src={v.src} alt="" className={`w-full object-cover opacity-85 transition-transform duration-300 ease-out group-hover:scale-[1.03] ${large ? 'aspect-[16/9]' : 'aspect-[16/9] lg:aspect-[2.2/1]'}`} />
        <span className={`absolute grid place-items-center rounded-full bg-yellow text-charcoal transition-transform duration-150 group-hover:scale-105 ${large ? 'bottom-5 left-5 size-16' : 'bottom-3 left-3 size-11'}`}>
          <Play className={large ? 'size-7 fill-current' : 'size-5 fill-current'} aria-hidden />
        </span>
        <span className="absolute right-3 bottom-3 rounded bg-black/70 px-2 py-0.5 text-[12px] font-semibold text-white">{v.duration}</span>
      </div>
      <p className={`mt-3 font-display leading-tight font-bold uppercase ${large ? 'text-[28px] sm:text-[32px]' : 'text-[20px]'}`}>{v.title}</p>
      <p className="mt-1 text-[13px] text-white/55">{v.meta}</p>
    </a>
  )
}

const VIDEOS = [
  { title: 'Season 3 opening night — full highlights', meta: 'Yaba Hoopers vs Surulere Warriors · 6 Dec 2026', duration: '8:42', src: IMG.hero },
  { title: 'Obi’s buzzer-beater from every angle', meta: 'Matchday 7', duration: '1:16', src: IMG.moments },
  { title: 'Inside the Mushin youth clinic', meta: 'Community', duration: '4:05', src: IMG.clinic },
]

const TAGS = ['All', 'Action', 'Players', 'Match Day', 'Community']

const PHOTOS = [
  { src: IMG.players, alt: 'A player in red drives past a defender in blue', caption: 'Driving lane, Matchday 8', tag: 'Action', ratio: 'aspect-[16/9]' },
  { src: IMG.p2, alt: 'Portrait of Aisha Bello in red', caption: 'Aisha Bello, Surulere Warriors', tag: 'Players', ratio: 'aspect-[4/5]' },
  { src: IMG.fans, alt: 'Fans with painted faces cheering', caption: 'Green and white in the stands', tag: 'Match Day', ratio: 'aspect-[16/9]' },
  { src: IMG.street, alt: 'Night-time jump shot on a floodlit street court', caption: 'Friday Night Lights, Mushin', tag: 'Community', ratio: 'aspect-[3/4]' },
  { src: IMG.moments, alt: 'Team celebration after a game-winner', caption: 'The buzzer-beater', tag: 'Action', ratio: 'aspect-[16/9]' },
  { src: IMG.p1, alt: 'Portrait of Chukwuemeka Obi in green', caption: 'Chukwuemeka Obi, Yaba Hoopers', tag: 'Players', ratio: 'aspect-[4/5]' },
  { src: IMG.coach, alt: 'Coach drawing a play during a timeout', caption: 'Timeout, fourth quarter', tag: 'Match Day', ratio: 'aspect-[3/4]' },
  { src: IMG.watchLocal, alt: 'Crowd around a street court', caption: 'The whole block shows up', tag: 'Community', ratio: 'aspect-[16/10]' },
  { src: IMG.p3, alt: 'Portrait of Tunde Adeyemi in blue', caption: 'Tunde Adeyemi, Lekki Lions', tag: 'Players', ratio: 'aspect-[4/5]' },
  { src: IMG.court, alt: 'Empty arena before tip-off', caption: 'Teslim Balogun, before the doors open', tag: 'Match Day', ratio: 'aspect-[16/9]' },
  { src: IMG.huddle, alt: 'Team huddle at sunset', caption: 'Huddle at golden hour', tag: 'Community', ratio: 'aspect-[4/5]' },
  { src: IMG.p4, alt: 'Portrait of Ibrahim Musa in yellow', caption: 'Ibrahim Musa, Ikorodu Kings', tag: 'Players', ratio: 'aspect-[4/5]' },
]

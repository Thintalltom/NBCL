import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export type Slide = { key: string; title: string; caption: string; src: string; alt: string }

/** One large landscape photo at a time; swipe, arrows, keyboard, and titled tabs as pagination. */
export function SlideCarousel({ slides, label, onOpen }: { slides: Slide[]; label: string; onOpen?: () => void }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0])
  const reduce = useReducedMotion()
  const go = (next: number) => {
    const n = (next + slides.length) % slides.length
    setState([n, next > index ? 1 : -1])
  }
  const s = slides[index]

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(index + 1)
        if (e.key === 'ArrowLeft') go(index - 1)
      }}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-black sm:aspect-[4/3] lg:aspect-[16/9]">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={s.key}
            custom={dir}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            initial={reduce ? { opacity: 0 } : { x: dir > 0 ? '100%' : '-100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: dir > 0 ? '-100%' : '100%' }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(index + 1)
              else if (info.offset.x > 60) go(index - 1)
            }}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}: ${s.title}`}
          >
            <img src={s.src} alt={s.alt} draggable={false} loading="lazy" decoding="async" className="size-full select-none" />
            <div className="absolute inset-x-0 bottom-0 bg-black/45 px-5 py-4 backdrop-blur-[2px] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md sm:rounded-xl sm:px-6">
              <p className="font-display text-[30px] leading-none font-extrabold uppercase text-white sm:text-[40px]">{s.title}</p>
              <p className="mt-1.5 text-[15px] text-white/85">{s.caption}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute top-4 right-4 flex gap-2">
          <ArrowBtn dir="prev" onClick={() => go(index - 1)} />
          <ArrowBtn dir="next" onClick={() => go(index + 1)} />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div role="tablist" aria-label="Choose slide" className="grid cursor-pointer flex-1 grid-cols-4 gap-2 sm:max-w-xl">
          {slides.map((sl, i) => (
            <button
              key={sl.key}
              role="tab"
              aria-selected={i === index}
              aria-label={sl.title}
              onClick={() => go(i)}
              className="group flex min-h-11 flex-col justify-center cursor-pointer gap-2 text-left"
            >
              <span className={`h-1 rounded-full transition-colors duration-200 ${i === index ? 'bg-yellow' : 'bg-white/25 group-hover:bg-white/50'}`} />
              <span className={`hidden text-[13px] font-semibold uppercase tracking-wide sm:block ${i === index ? 'text-white' : 'text-white/55'}`}>
                {sl.title}
              </span>
            </button>
          ))}
        </div>
        {onOpen && (
          <button onClick={onOpen} className="min-h-11 cursor-pointer shrink-0 text-[14px] font-semibold text-white underline-offset-4 hover:underline">
            Full gallery →
          </button>
        )}
      </div>
    </div>
  )
}

function ArrowBtn({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  const Icon = dir === 'prev' ? ArrowLeft : ArrowRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === 'prev' ? 'Previous slide' : 'Next slide'}
      className="grid size-11 place-items-center rounded-full bg-white/90 text-charcoal transition-[background-color,transform] duration-150 hover:bg-white active:scale-95"
    >
      <Icon className="size-5" />
    </button>
  )
}

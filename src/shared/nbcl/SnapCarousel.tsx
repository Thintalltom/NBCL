import React, { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

/**
 * Native scroll-snap track: swipes on touch, arrows + dots everywhere.
 * Pass `itemClassName` to size each item (e.g. "w-[78%] sm:w-[45%] lg:w-[calc(25%-18px)]").
 */
export function SnapCarousel({
  label,
  children,
  itemClassName,
  tone = 'dark',
}: {
  label: string
  children: React.ReactNode[]
  itemClassName: string
  tone?: 'dark' | 'light'
}) {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })
  const count = children.length

  const update = () => {
    const el = track.current
    if (!el) return
    const first = el.children[0] as HTMLElement | undefined
    const step = first ? first.offsetWidth + 24 : el.clientWidth
    setActive(Math.min(count - 1, Math.round(el.scrollLeft / step)))
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }
  useEffect(update, [])

  const scrollTo = (i: number) => {
    const el = track.current
    const item = el?.children[i] as HTMLElement | undefined
    if (el && item) el.scrollTo({ left: item.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }
  const page = (d: 1 | -1) => scrollTo(Math.max(0, Math.min(count - 1, active + d)))

  const dot = tone === 'dark' ? ['bg-charcoal', 'bg-charcoal/20'] : ['bg-yellow', 'bg-white/25']
  const btn =
    tone === 'dark'
      ? 'border-charcoal/15 text-charcoal hover:bg-charcoal hover:text-white'
      : 'border-white/25 text-white hover:bg-white hover:text-charcoal'

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        onScroll={update}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); page(1) }
          if (e.key === 'ArrowLeft') { e.preventDefault(); page(-1) }
        }}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth"
      >
        {children.map((c, i) => (
          <li key={i} className={`shrink-0 snap-start ${itemClassName}`} aria-label={`${i + 1} of ${count}`}>
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center">
          {children.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to item ${i + 1}`}
              aria-current={i === active}
              className="grid size-6 place-items-center"
            >
              <span className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${i === active ? `w-5 ${dot[0]}` : `w-1.5 ${dot[1]}`}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => page(-1)} disabled={edges.start} aria-label="Previous" className={`grid size-11 place-items-center rounded-full border transition-colors duration-150 disabled:pointer-events-none disabled:opacity-30 ${btn}`}>
            <ArrowLeft className="size-5" />
          </button>
          <button type="button" onClick={() => page(1)} disabled={edges.end} aria-label="Next" className={`grid size-11 place-items-center rounded-full border transition-colors duration-150 disabled:pointer-events-none disabled:opacity-30 ${btn}`}>
            <ArrowRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

import React from 'react'
import { IMG } from './data'

export function Logo({ tone = 'light', compact = false }: { tone?: 'light' | 'dark'; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#f8f8f8]">
        <img src={IMG.logoMark} alt="" className="size-10 object-contain" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="flex items-end gap-[1px] leading-none">
          {[['L', '#087A42'], ['B', '#E63946'], ['C', '#F4C542'], ['L', '#123B70']].map(([letter, color]) => (
            <span key={letter + color} className="font-display text-[28px] font-extrabold" style={{ color, textShadow: `1px 1px 0 rgba(0,0,0,0.18)` }}>{letter}</span>
          ))}
        </span>
        {!compact && (
          <span className="mt-0.5 hidden flex-col sm:flex">
            <span className={`text-[10.5px] font-medium tracking-wide ${tone === 'light' ? 'text-white/60' : 'text-muted'}`}>
              Lagos Basketball Community League
            </span>
            <span className={`text-[9px] font-semibold italic tracking-widest ${tone === 'light' ? 'text-white/35' : 'text-muted/60'}`}>
              Ẹ̀kọ́ Àkẹ́tẹ̀ Ìlú Ọgbọ́n
            </span>
          </span>
        )}
      </span>
    </span>
  )
}

import React from 'react'
import { IMG } from './data'

export function Logo({ tone = 'light', compact = false }: { tone?: 'light' | 'dark'; compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#f8f8f8]">
        <img src={IMG.logoMark} alt="" className="size-10 object-contain" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[26px] font-extrabold tracking-wide ${tone === 'light' ? 'text-white' : 'text-charcoal'}`}>
          LBCL
        </span>
        {!compact && (
          <span className={`mt-0.5 hidden text-[10.5px] font-medium tracking-wide sm:block ${tone === 'light' ? 'text-white/60' : 'text-muted'}`}>
            Lagos Basketball Community League
          </span>
        )}
      </span>
    </span>
  )
}

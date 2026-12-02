import React from 'react'
import type { Team } from './data'

/** Placeholder crest until official team logos are supplied. */
export function TeamCrest({ team, size = 64 }: { team: Team; size?: number }) {
  return (
    <span
      role="img"
      aria-label={`${team.name} crest`}
      className="relative grid shrink-0 place-items-center rounded-2xl font-display font-extrabold"
      style={{ width: size, height: size, background: team.color, color: team.ink, fontSize: size * 0.4 }}
    >
      {team.short}
      <span className="absolute right-0 bottom-0 size-[22%] rounded-br-2xl rounded-tl-md bg-white/25" />
    </span>
  )
}

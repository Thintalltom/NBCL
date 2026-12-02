import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { LANGS, type Lang } from './i18n'

export function LanguageSelect({
  lang,
  onChange,
  tone = 'light',
  align = 'right',
  up = false,
}: {
  lang: Lang
  onChange?: (l: Lang) => void
  tone?: 'light' | 'dark'
  align?: 'left' | 'right'
  up?: boolean
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0]

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Language: ${current.label}`}
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[14px] font-semibold transition-colors duration-150 ${
          tone === 'light' ? 'text-white/85 hover:bg-white/10 hover:text-white' : 'border border-charcoal/15 text-charcoal hover:bg-charcoal/5'
        }`}
      >
        <Globe className="size-4" aria-hidden />
        {current.short}
        <ChevronDown className={`size-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label="Choose language"
            initial={{ opacity: 0, y: up ? 6 : -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: up ? 6 : -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className={`absolute z-50 w-52 overflow-hidden rounded-xl border border-line bg-white p-1.5 text-charcoal shadow-[0_12px_32px_rgba(0,0,0,0.18)] ${
              align === 'right' ? 'right-0' : 'left-0'
            } ${up ? 'bottom-full mb-2 origin-bottom' : 'top-full mt-2 origin-top'}`}
          >
            {LANGS.map((l) => (
              <li key={l.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={l.code === lang}
                  onClick={() => {
                    onChange?.(l.code)
                    setOpen(false)
                  }}
                  className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-[14px] hover:bg-offwhite"
                >
                  <span>
                    <span className="mr-2 inline-block w-8 text-[12px] font-semibold text-muted">{l.short}</span>
                    {l.label}
                  </span>
                  {l.code === lang && <Check className="size-4 text-green" aria-hidden />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

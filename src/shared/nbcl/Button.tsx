import React from 'react'
import { ArrowUpRight } from 'lucide-react'

type Variant = 'green' | 'gold' | 'light' | 'outline-light' | 'outline-dark' | 'text'

const styles: Record<Variant, string> = {
  green: 'bg-green text-white hover:bg-green-deep',
  gold: 'bg-yellow text-charcoal hover:bg-[#e8b829]',
  light: 'bg-white text-charcoal hover:bg-offwhite',
  'outline-light': 'border border-white/40 text-white hover:border-white hover:bg-white/10',
  'outline-dark': 'border border-charcoal/20 text-charcoal hover:border-charcoal hover:bg-charcoal/5',
  text: 'px-0! text-green hover:text-green-deep underline-offset-4 hover:underline',
}

type Props = {
  variant?: Variant
  href?: string
  external?: boolean
  onClick?: () => void
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit'
}

/** Anchor when given an href, button otherwise. External links get an arrow and open in a new tab. */
export function Button({ variant = 'green', href, external, onClick, children, className = '', type = 'button' }: Props) {
  const cls = `inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-[15px] font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] ${styles[variant]} ${className}`
  const inner = (
    <>
      {children}
      {external && <ArrowUpRight className="size-4" aria-hidden />}
    </>
  )
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  )
}

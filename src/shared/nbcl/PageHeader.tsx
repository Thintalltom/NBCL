import React from 'react'
import { motion } from 'framer-motion'
import { Container } from './SiteShell'

/** Dark photographic header for inner pages. */
export function PageHeader({ title, sub, image, alt }: { title: string; sub?: string; image: string; alt: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal">
      <img src={image} alt={alt} className="absolute inset-0 -z-10 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-charcoal/65" />
      <Container className="pt-20 pb-14 md:pt-28 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl"
        >
          <h1 className="font-display text-[40px] leading-[0.92] font-extrabold uppercase tracking-tight text-white sm:text-[56px] lg:text-[72px]">
            {title}
          </h1>
          {sub && <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/80 sm:text-[17px]">{sub}</p>}
        </motion.div>
      </Container>
      <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-1.5">
        <span className="flex-[6] bg-green" />
        <span className="flex-[2] bg-red" />
        <span className="flex-[2] bg-yellow" />
        <span className="flex-1 bg-blue" />
      </div>
    </section>
  )
}

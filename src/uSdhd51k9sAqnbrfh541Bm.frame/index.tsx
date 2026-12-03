import React, { useEffect, useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'

import { SiteShell, Container } from '../shared/nbcl/SiteShell'
import { SOCIALS } from '../shared/nbcl/SocialIcons'
import { t, type Lang } from '../shared/nbcl/i18n'
import type { SiteProps } from '../shared/nbcl/types'

type Props = Partial<typeof args> & SiteProps

export default function Contact(props: Props) {
  const { lang, state, topic, onLangChange, onNavigate } = { ...args, ...props } as Props & { lang: Lang; state: string; topic: string }
  const [sent, setSent] = useState(state === 'sent')
  const [subject, setSubject] = useState(topic)
  useEffect(() => setSent(state === 'sent'), [state])
  useEffect(() => setSubject(topic), [topic])
  const isSponsor = subject === 'Sponsorship & partnership'

  return (
    <SiteShell page="contact" lang={lang} onLangChange={onLangChange} onNavigate={onNavigate}>
      <section className="pattern-steps-dark border-b border-line">
        <Container className="pt-14 pb-10 md:pt-20 md:pb-14">
          <h1 className="font-display text-[44px] leading-[0.9] font-extrabold uppercase tracking-tight sm:text-[64px] lg:text-[80px]">
            {t(lang, 'contact')}
          </h1>
          {/* <p className="mt-3 max-w-lg text-[16px] text-charcoal/70">Questions, partnerships, press or tickets — we usually reply within two working days.</p> */}
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          {/* Details */}
          <div>
            <dl className="divide-y divide-line border-y border-line">
              {DESKS.map((d) => (
                <div key={d.title} className="py-5">
                  <dt className="font-semibold">{d.title}</dt>
                  <dd className="mt-1 text-[14px] text-charcoal/65">{d.text}</dd>
                  <dd className="mt-2">
                    <a href={`mailto:${d.email}`} className="inline-flex min-h-9 items-center gap-2 text-[15px] font-semibold text-green underline-offset-4 hover:underline">
                      <Mail className="size-4" aria-hidden /> {d.email}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-6 space-y-2 text-[15px] text-charcoal/75">
              <li className="flex items-center gap-2"><Phone className="size-4 text-green" aria-hidden /><a href="tel:+2348141734132">+234 814 173 4132</a> · Fri–Sat, 5 PM–7 PM</li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />     First Bank Basketball & Games arena. T.A LAGBAJA CANTONMENT, IKEJA, LAGOS STATE.</li>
            </ul>
            <ul className="mt-6 flex gap-2" aria-label="LBCL on social media">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`LBCL on ${s.name}`} className="grid size-11 place-items-center rounded-full border border-charcoal/15 text-charcoal/75 transition-colors duration-150 hover:bg-charcoal hover:text-white">
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          {/* <div className="rounded-2xl border border-line bg-white p-6 sm:p-8 lg:p-10">
            {sent ? (
              <div role="status" className="flex min-h-[420px] flex-col items-start justify-center">
                <CheckCircle2 className="size-10 text-green" aria-hidden />
                <h2 className="mt-4 font-display text-[32px] leading-none font-extrabold uppercase">Message received.</h2>
                <p className="mt-3 max-w-sm text-[16px] text-charcoal/70">
                  Thanks for reaching out. The {isSponsor ? 'partnerships' : 'LBCL'} team will reply to your email within two working days.
                </p>
                <button onClick={() => setSent(false)} className="mt-6 min-h-11 text-[15px] font-semibold text-green underline-offset-4 hover:underline">
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
              >
                <h2 className="font-display text-[28px] leading-none font-extrabold uppercase sm:text-[32px]">Send us a message</h2>
                <fieldset className="mt-6">
                  <legend className="text-[13px] font-semibold text-charcoal/70">What’s it about?</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TOPICS.map((tp) => (
                      <label key={tp} className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[14px] font-medium transition-colors duration-150 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-yellow ${subject === tp ? 'border-green bg-green text-white' : 'border-charcoal/15 hover:border-charcoal/40'}`}>
                        <input type="radio" name="topic" value={tp} checked={subject === tp} onChange={() => setSubject(tp)} className="sr-only" />
                        {tp}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" id="name" autoComplete="name" />
                  <Field label="Email" id="email" type="email" autoComplete="email" />
                  {isSponsor && <Field label="Company or organisation" id="org" autoComplete="organization" />}
                  {isSponsor && (
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="budget" className="text-[13px] font-semibold text-charcoal/70">Interested in</label>
                      <select id="budget" className="min-h-12 rounded-lg border border-charcoal/15 bg-white px-3 text-[15px] focus:border-green focus:outline-none">
                        <option>Title or presenting partner</option>
                        <option>Team or jersey partner</option>
                        <option>Community &amp; youth programmes</option>
                        <option>Match-day activation</option>
                      </select>
                    </div>
                  )}
                </div>
                <div className="mt-4 flex flex-col gap-1.5">
                  <label htmlFor="msg" className="text-[13px] font-semibold text-charcoal/70">Message</label>
                  <textarea id="msg" required rows={5} className="rounded-lg border border-charcoal/15 px-3 py-2.5 text-[15px] focus:border-green focus:outline-none" />
                </div>
                <button type="submit" className="mt-6 min-h-12 w-full rounded-full bg-green px-6 text-[15px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-green-deep active:scale-[0.98] sm:w-auto">
                  Send message
                </button>
              </form>
            )}
          </div> */}
        </Container>
      </section>
    </SiteShell>
  )
}

export const args = {
  lang: 'en',
  state: 'default',
  topic: 'General enquiry',
}

export const argTypes = {
  lang: { control: 'select', options: ['en', 'pcm', 'yo', 'ha', 'ig'] },
  state: { control: 'radio', options: ['default', 'sent'] },
  topic: { control: 'select', options: ['General enquiry', 'Sponsorship & partnership', 'Media & press', 'Tickets'] },
}

function Field({ label, id, type = 'text', autoComplete }: { label: string; id: string; type?: string; autoComplete?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-semibold text-charcoal/70">{label}</label>
      <input id={id} type={type} required autoComplete={autoComplete} className="min-h-12 rounded-lg border border-charcoal/15 px-3 text-[15px] focus:border-green focus:outline-none" />
    </div>
  )
}

const TOPICS = ['General enquiry', 'Sponsorship & partnership', 'Media & press', 'Tickets']

const DESKS = [
  { title: 'General enquiries', text: 'Anything about the league, events or getting involved.', email: 'lagosbasketballcommunityinfo@gmail.com' },
  // { title: 'Sponsorship & partnerships', text: 'Brand partnerships, team sponsorship and community programmes.', email: 'lagosbasketballcommunityinfo@gmail.com' },
  // { title: 'Media & press', text: 'Accreditation, interviews and photo requests.', email: 'media@LBCL.ng' },
  // { title: 'League operations', text: 'Teams, player registration and officiating.', email: 'operations@LBCL.ng' },
]

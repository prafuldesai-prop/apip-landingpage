'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import type { Testimonial } from '@/content/landing'
import { asset } from '@/lib/assets'
import { Container } from '@/components/ui/container'
import { Reveal } from '@/components/ui/reveal'

function ScrollWord({ word, range, progress, strong }: { word: string; range: [number, number]; progress: MotionValue<number>; strong: boolean }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={{ opacity }} className={strong ? 'font-semibold text-accent' : undefined}>
      {word}{' '}
    </motion.span>
  )
}

/** Full-width statement. Words light up as the reader scrolls through it. */
export function StatementQuote({ t }: { t: Testimonial }) {
  const ref = useRef<HTMLQuoteElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = [
    ...t.before.trim().split(' ').map((w) => ({ w, strong: false })),
    ...t.highlight.split(' ').map((w) => ({ w, strong: true })),
  ]

  return (
    <section className="bg-surface-2 py-24 md:py-36" aria-label={`${t.company} testimonial`}>
      <Container>
        <figure className="mx-auto max-w-[1060px]">
          <Reveal>
            <p className="text-center font-mono text-[13px] font-medium tracking-[0.28em] text-muted">{t.company}</p>
          </Reveal>
          <blockquote ref={ref} className="mt-8 text-center text-[clamp(1.6rem,3.4vw,2.9rem)] font-medium leading-[1.2] tracking-[-0.02em] text-ink">
            <span aria-hidden="true">“</span>
            {reduce ? (
              <>
                {t.before}
                <strong className="font-semibold text-accent">{t.highlight}</strong>
              </>
            ) : (
              words.map((x, i) => (
                <ScrollWord key={i} word={x.w} strong={x.strong} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
              ))
            )}
            <span aria-hidden="true">”</span>
          </blockquote>
          <Reveal className="mt-10 flex items-center justify-center gap-3.5">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-[14px] font-semibold text-white">{t.initials}</span>
            <figcaption className="text-left">
              <span className="block text-[15.5px] font-semibold text-ink">{t.name}</span>
              <span className="block text-[14px] text-muted">{t.role}</span>
            </figcaption>
          </Reveal>
        </figure>
      </Container>
    </section>
  )
}

/** Editorial card with the attribution column on the left. */
export function CardQuote({ t }: { t: Testimonial }) {
  return (
    <section className="pb-24 md:pb-36" aria-label={`${t.company} testimonial`}>
      <Container>
        <Reveal>
          <figure className="grid gap-10 rounded-panel bg-surface-2 p-8 md:grid-cols-12 md:gap-12 md:p-14">
            <div className="flex flex-col justify-between gap-8 md:col-span-4">
              <p className="font-mono text-[13px] font-medium tracking-[0.28em] text-muted">{t.company}</p>
              <figcaption className="flex items-center gap-4">
                <Image src={asset(t.avatar!)} alt={t.name} width={56} height={56} className="h-14 w-14 rounded-full object-cover ring-4 ring-accent-soft" />
                <span>
                  <span className="block text-[15.5px] font-semibold text-ink">{t.name}</span>
                  <span className="block text-[14px] text-muted">{t.role}</span>
                </span>
              </figcaption>
            </div>
            <blockquote className="text-[clamp(1.25rem,2.2vw,1.8rem)] font-medium leading-[1.35] tracking-[-0.015em] text-ink md:col-span-8 md:border-l md:border-line-strong md:pl-12">
              <span aria-hidden="true">“</span>
              {t.before}
              <strong className="font-semibold text-accent">{t.highlight}</strong>
              <span aria-hidden="true">”</span>
            </blockquote>
          </figure>
        </Reveal>
      </Container>
    </section>
  )
}

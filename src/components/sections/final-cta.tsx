'use client'

import { motion, useReducedMotion } from 'motion/react'
import { finalCta } from '@/content/landing'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Reveal } from '@/components/ui/reveal'

export function FinalCta() {
  const reduce = useReducedMotion()
  return (
    <section className="pb-24 md:pb-32">
      <Container>
        <div className="relative isolate overflow-hidden rounded-panel bg-accent px-6 py-20 text-center md:px-16 md:py-32">
          {/* Slow drifting light. Draws the eye to the last conversion point. */}
          <motion.div
            aria-hidden="true"
            className="absolute -left-1/4 -top-1/2 -z-10 h-[140%] w-[70%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.28),transparent_60%)]"
            animate={reduce ? undefined : { x: ['0%', '18%', '0%'], y: ['0%', '10%', '0%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -bottom-1/2 -right-1/4 -z-10 h-[140%] w-[70%] rounded-full bg-[radial-gradient(circle,rgb(2_9_58/0.55),transparent_60%)]"
            animate={reduce ? undefined : { x: ['0%', '-14%', '0%'], y: ['0%', '-8%', '0%'] }}
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          />
          <Reveal>
            <h2 className="mx-auto max-w-[16ch] text-[clamp(2.25rem,5.4vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
              {finalCta.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button href={finalCta.primary.href} variant="inverse">{finalCta.primary.label}</Button>
            <Button href={finalCta.secondary.href} variant="ghost-inverse">{finalCta.secondary.label}</Button>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

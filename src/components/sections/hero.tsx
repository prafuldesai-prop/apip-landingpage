'use client'

import { motion, useReducedMotion } from 'motion/react'
import { hero } from '@/content/landing'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { FilmChapters, ProductFilm, useFilm } from '@/components/film/product-film'
import { ease } from '@/lib/motion'

function Word({ children, i, className }: { children: string; i: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
      <motion.span
        className={`inline-block ${className ?? ''}`}
        initial={reduce ? false : { y: '105%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.05, delay: 0.1 + i * 0.055, ease: ease.out }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/** monday-style split hero: message + chapter chips on the left, product film on the right. */
export function Hero() {
  const reduce = useReducedMotion()
  const film = useFilm()
  const rest = hero.titleAfter.split(' ')
  let i = 0

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: ease.out },
  })

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[820px] bg-[radial-gradient(55%_55%_at_80%_20%,rgb(0_87_255/0.08),transparent_70%),radial-gradient(40%_40%_at_0%_0%,rgb(98_174_240/0.10),transparent_70%)]"
      />
      <Container className="relative grid items-center gap-12 pb-16 pt-28 md:pt-32 lg:min-h-[min(100dvh,920px)] lg:grid-cols-12 lg:gap-10 lg:pb-20">
        <div className="lg:col-span-5">
          <h1 className="text-[clamp(2.5rem,3.9vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
            <Word i={i++}>{hero.titleBefore}</Word>{' '}
            <span className="relative inline-block">
              <Word i={i++} className="pr-[0.05em] font-semibold italic text-accent">
                {hero.titleAccent}
              </Word>
              <motion.span
                aria-hidden="true"
                className="absolute bottom-[0.06em] left-0 h-[0.09em] w-full origin-left rounded-full bg-accent/25"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.9, ease: ease.out }}
              />
            </span>{' '}
            {rest.map((w, k) => (
              <span key={k}>
                <Word i={i++}>{w}</Word>{' '}
              </span>
            ))}
          </h1>

          <motion.p {...fadeUp(0.55)} className="mt-6 max-w-[46ch] text-lead text-body">
            {hero.body}
          </motion.p>

          <motion.div {...fadeUp(0.7)} className="mt-8">
            <FilmChapters film={film} />
          </motion.div>

          <motion.div {...fadeUp(0.85)} className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="secondary">
              {hero.secondary.label}
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="lg:col-span-7"
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.35, ease: ease.out }}
        >
          <ProductFilm film={film} />
        </motion.div>
      </Container>
    </section>
  )
}

'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { hero, trusted } from '@/content/landing'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { FilmChapters, ProductFilm, useFilm } from '@/components/film/product-film'
import { FlipWall } from '@/components/ui/flip-wall'
import { ease } from '@/lib/motion'

/**
 * Masked word reveal. The mask carries extra room below (descenders) and to the
 * right (italic overhang), pulled back with negative margins so line rhythm is unchanged.
 */
function Word({ children, i, italic }: { children: string; i: number; italic?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <span
      className={
        italic
          ? 'inline-block overflow-hidden pb-[0.2em] pr-[0.14em] -mb-[0.2em] -mr-[0.14em] align-baseline'
          : 'inline-block overflow-hidden pb-[0.2em] -mb-[0.2em] align-baseline'
      }
    >
      <motion.span
        className={italic ? 'inline-block italic text-accent' : 'inline-block'}
        initial={reduce ? false : { y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.05, delay: 0.1 + i * 0.055, ease: ease.out }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/** Product shots (all from the live page) on the backs of the flip tiles. */
const SHOTS: string[] = [
  'bento-fin.png',
  'bento-inbox-multiplayer.png',
  'bento-workflows.png',
  'bento-article-suggestions.png',
  'bento-messenger-customizable.png',
  'bento-inbox-lightning-fast.png',
  'bento-platform-reporting.png',
  'bento-inbox-configurable.png',
  'bento-conversation-topics.png',
  'bento-inbox-team-management.png',
  'bento-messenger-configurable.png',
  'bento-inbox-omnichannel.png',
]

/**
 * Centred editorial hero with a flip-tile wall (customer logos turning into product shots) on both sides;
 * the product film rises underneath on a soft blue stage and levels out on scroll.
 */
export function Hero() {
  const reduce = useReducedMotion()
  const film = useFilm()
  const rest = hero.titleAfter.split(' ')
  let i = 0

  const stage = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'start 0.18'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, 0])
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.9, 1])
  const glow = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.45, 1])

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: ease.out },
  })

  const copy = (
    <Container className="relative z-10 pt-32 text-center md:pt-40">
      <h1 className="mx-auto max-w-[19ch] text-balance text-[clamp(2.6rem,5.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink">
        <Word i={i++}>{hero.titleBefore}</Word>{' '}
        <span className="relative isolate inline-block">
          <Word i={i++} italic>
            {hero.titleAccent}
          </Word>
          <motion.span
            aria-hidden="true"
            className="absolute -bottom-[0.02em] left-[0.02em] right-[0.06em] -z-10 h-[0.16em] origin-left rounded-full bg-accent/15"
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

      <motion.p {...fadeUp(0.55)} className="mx-auto mt-7 max-w-[52ch] text-lead text-body">
        {hero.body}
      </motion.p>

      <motion.div {...fadeUp(0.7)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Button href={hero.primary.href}>{hero.primary.label}</Button>
        <Button href={hero.secondary.href} variant="secondary">
          {hero.secondary.label}
        </Button>
      </motion.div>
    </Container>
  )

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Top wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-[radial-gradient(60%_60%_at_50%_0%,rgb(0_87_255/0.07),transparent_72%)]"
      />

      <FlipWall logos={trusted.logos} shots={SHOTS} className="pb-4">
        {copy}
      </FlipWall>

      {/* Product stage */}
      <Container className="relative mt-16 pb-16 md:mt-20 md:pb-24">
        {/* Blue stage panel behind the lower part of the film */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: glow }}
          className="pointer-events-none absolute inset-x-5 bottom-0 top-[18%] rounded-panel bg-[linear-gradient(180deg,var(--color-accent-soft),rgb(233_240_255/0.35)_70%,transparent)] md:inset-x-8"
        />
        <motion.div
          aria-hidden="true"
          style={{ opacity: glow }}
          className="pointer-events-none absolute left-1/2 top-[30%] h-[60%] w-[70%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_87_255/0.22),transparent)] blur-2xl"
        />

        <motion.div {...fadeUp(0.85)} className="relative flex justify-center">
          <FilmChapters film={film} variant="bar" />
        </motion.div>

        <div ref={stage} className="relative mx-auto mt-6 max-w-[1080px] [perspective:1800px]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.45, ease: ease.out }}
          >
            <motion.div
              style={{ rotateX, scale, transformOrigin: '50% 0%' }}
              className="rounded-[calc(var(--radius-panel)+0.5rem)] bg-white/70 p-2 shadow-[0_0_0_1px_rgb(0_87_255/0.10),0_50px_100px_-40px_rgb(2_9_58/0.35)] will-change-transform"
            >
              <ProductFilm film={film} />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

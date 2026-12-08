'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { automation as p } from '@/content/landing'
import { CheckList } from '@/components/ui/check-list'
import { Container } from '@/components/ui/container'
import { ProductImage } from '@/components/ui/product-image'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { cn } from '@/lib/cn'
import { ease, spring } from '@/lib/motion'

const AUTOPLAY_MS = 5500
const TINTS = ['bg-tint-blue', 'bg-tint-lilac', 'bg-tint-mint', 'bg-tint-sand', 'bg-tint-blue']

/** monday-style tabbed showcase: centered heading, pill tabs, one large tray. */
export function Automation() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState(false)
  const tray = useRef<HTMLDivElement>(null)
  const inView = useInView(tray, { amount: 0.5 })
  const running = inView && !hover && !reduce
  const f = p.features[active]

  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setActive((a) => (a + 1) % p.features.length), AUTOPLAY_MS)
    return () => window.clearTimeout(t)
  }, [running, active])

  return (
    <section id={p.id} className="relative py-24 md:py-36">
      <Container>
        <SectionHeading label={p.label} title={p.title} body={p.body} link={p.link} />

        <Reveal className="mt-12 flex justify-center md:mt-14">
          <div
            role="tablist"
            aria-label={`${p.label} features`}
            className="no-scrollbar -mx-5 flex max-w-[calc(100%+2.5rem)] gap-1 overflow-x-auto rounded-full px-5 md:mx-0 md:max-w-full md:bg-surface-2 md:p-1.5"
          >
            {p.features.map((x, i) => (
              <button
                key={x.title}
                type="button"
                role="tab"
                id={`auto-tab-${i}`}
                aria-selected={i === active}
                aria-controls="auto-panel"
                onClick={() => setActive(i)}
                className={cn(
                  'relative h-11 shrink-0 rounded-full px-5 text-[15px] font-semibold transition-colors duration-300',
                  i === active ? 'text-white' : 'bg-surface-2 text-body hover:text-ink md:bg-transparent',
                )}
              >
                {i === active && (
                  <motion.span layoutId="auto-pill" className="absolute inset-0 rounded-full bg-ink" transition={spring.snappy} />
                )}
                <span className="relative">{x.title}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-8">
          <div
            ref={tray}
            id="auto-panel"
            role="tabpanel"
            aria-labelledby={`auto-tab-${active}`}
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => setHover(false)}
            className="grid overflow-hidden rounded-panel bg-surface-2 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between gap-10 p-8 md:p-12 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={f.title}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: ease.out }}
                >
                  <h3 className="text-[clamp(1.75rem,2.6vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-4 max-w-[40ch] text-lead text-body">{f.body}</p>
                </motion.div>
              </AnimatePresence>

              <div className="flex gap-1.5" aria-hidden="true">
                {p.features.map((x, i) => (
                  <span key={x.title} className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
                    {i === active && (
                      <motion.span
                        key={`${active}-${running}`}
                        className="block h-full origin-left rounded-full bg-accent"
                        initial={{ scaleX: running ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: running ? AUTOPLAY_MS / 1000 : 0, ease: 'linear' }}
                      />
                    )}
                    {i < active && <span className="block h-full rounded-full bg-accent/40" />}
                  </span>
                ))}
              </div>
            </div>

            <div className={cn('relative flex min-h-[320px] items-center justify-center p-6 transition-colors duration-700 md:p-12 lg:col-span-7', TINTS[active])}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={f.title}
                  className="w-full overflow-hidden rounded-media shadow-lift"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.98, filter: 'blur(6px)' }}
                  transition={{ duration: 0.55, ease: ease.out }}
                >
                  <ProductImage file={f.image!} sizes="(min-width: 1024px) 680px, 100vw" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <div className="mx-auto mt-14 max-w-[1080px]">
          <CheckList items={p.benefits} layout="row" />
        </div>
      </Container>
    </section>
  )
}

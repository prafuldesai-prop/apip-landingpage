'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { platform as p } from '@/content/landing'
import { CheckList } from '@/components/ui/check-list'
import { Container } from '@/components/ui/container'
import { FeatureCard } from '@/components/ui/feature-card'
import { FEATURE_ICONS } from '@/components/ui/icons'
import { ProductImage } from '@/components/ui/product-image'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { useSpotlight } from '@/components/ui/use-spotlight'
import { ease } from '@/lib/motion'

/** Left heading with benefits, integrations hub, asymmetric bento with a dark capability strip. */
export function Platform() {
  const reduce = useReducedMotion()
  const [reporting, customerData, ...iconFeatures] = p.features
  const spot = useSpotlight<HTMLDivElement>()
  const hub = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: hub, offset: ['start end', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.12, 1, 1.04])

  return (
    <section id={p.id} className="relative py-24 md:py-36">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <SectionHeading label={p.label} title={p.title} body={p.body} link={p.link} align="left" className="lg:col-span-7" />
          <div className="lg:col-span-5 lg:pb-2">
            <CheckList items={p.benefits} />
          </div>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <div ref={hub} className="overflow-hidden rounded-panel bg-stage">
            <motion.div style={{ scale: imgScale }} className="will-change-transform">
              <ProductImage file={p.image.src} alt={p.image.alt} />
            </motion.div>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          <FeatureCard feature={reporting} tint="bg-tint-blue" className="md:col-span-5" />
          <FeatureCard feature={customerData} tint="bg-tint-mint" delay={0.08} className="md:col-span-7" />

          <Reveal className="md:col-span-12">
            <div
              ref={spot.ref}
              onPointerMove={spot.onPointerMove}
              className="spotlight grid grid-cols-1 gap-10 overflow-hidden rounded-panel bg-[linear-gradient(120deg,var(--color-stage-2),var(--color-stage)_55%)] p-8 sm:grid-cols-2 md:p-12 lg:grid-cols-4 lg:gap-0"
            >
              {iconFeatures.map((f, i) => {
                const Icon = FEATURE_ICONS[f.icon!]
                return (
                  <motion.div
                    key={f.title}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: ease.out }}
                    className="group relative z-[2] lg:border-l lg:border-white/10 lg:px-8 lg:first:border-l-0 lg:first:pl-0"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.07] text-accent-ink shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] transition-transform duration-500 ease-spring group-hover:-translate-y-1 group-hover:-rotate-6">
                      <Icon size={24} weight="duotone" />
                    </span>
                    <h3 className="mt-5 text-[18.5px] font-semibold tracking-[-0.01em] text-white">{f.title}</h3>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-white/65">{f.body}</p>
                  </motion.div>
                )
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

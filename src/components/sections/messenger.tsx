'use client'

import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { messenger as p } from '@/content/landing'
import { Container } from '@/components/ui/container'
import { FeatureCard } from '@/components/ui/feature-card'
import { FEATURE_ICONS } from '@/components/ui/icons'
import { ProductImage } from '@/components/ui/product-image'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'

/** Centered heading, a stage that opens up as it scrolls in, image pair + icon row. */
export function Messenger() {
  const reduce = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.86, 1])
  const radius = useTransform(scrollYProgress, [0, 1], reduce ? [32, 32] : [64, 32])

  const [custom, config, ...iconFeatures] = p.features

  return (
    <section id={p.id} className="relative overflow-hidden py-24 md:py-36">
      <Container>
        <SectionHeading label={p.label} title={p.title} body={p.body} link={p.link} />

        <div ref={stage} className="mt-14 md:mt-20">
          <motion.div style={{ scale, borderRadius: radius }} className="overflow-hidden bg-tint-coral will-change-transform">
            <ProductImage file={p.image.src} alt={p.image.alt} />
          </motion.div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          <FeatureCard feature={custom} tint="bg-tint-coral" className="md:col-span-7" />
          <FeatureCard feature={config} tint="bg-tint-blue" delay={0.08} className="md:col-span-5" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {iconFeatures.map((f, i) => {
            const Icon = FEATURE_ICONS[f.icon!]
            return (
              <Reveal
                key={f.title}
                delay={i * 0.07}
                className="group lg:border-l lg:border-line lg:px-8 lg:first:border-l-0 lg:first:pl-0"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent transition-transform duration-500 ease-spring group-hover:-translate-y-1 group-hover:-rotate-6">
                  <Icon size={24} weight="duotone" />
                </span>
                <h3 className="mt-5 text-[18.5px] font-semibold tracking-[-0.01em] text-ink">{f.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-body">{f.body}</p>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

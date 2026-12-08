'use client'

import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react/dist/ssr'
import { inbox as p } from '@/content/landing'
import { CheckList } from '@/components/ui/check-list'
import { Container } from '@/components/ui/container'
import { ProductImage } from '@/components/ui/product-image'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { cn } from '@/lib/cn'

const TINTS = ['bg-tint-blue', 'bg-tint-lilac', 'bg-tint-mint', 'bg-tint-sand', 'bg-tint-coral', 'bg-tint-blue']

/** Dark stage panel for the pillar, then a snap carousel of the six Inbox features. */
export function Inbox() {
  const track = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState<{ start: boolean; end: boolean }>({ start: true, end: false })

  const scrollByCard = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }
  const syncEdges = () => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 })
  }

  return (
    <section id={p.id} className="relative py-12 md:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-panel bg-stage px-6 pb-6 pt-16 md:px-14 md:pb-14 md:pt-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_15%_0%,var(--color-stage-2),transparent_65%),radial-gradient(40%_40%_at_95%_15%,rgb(0_87_255/0.35),transparent_70%)]"
          />
          <SectionHeading label={p.label} title={p.title} body={p.body} link={p.link} tone="light" align="left" className="relative" />
          <Reveal className="relative mt-14 md:mt-16">
            <div className="overflow-hidden rounded-card shadow-[0_0_0_1px_rgb(255_255_255/0.08),0_40px_80px_-30px_rgb(0_0_0/0.6)]">
              <ProductImage file={p.image.src} alt={p.image.alt} />
            </div>
          </Reveal>
          <div className="relative mt-10 md:mt-12">
            <CheckList items={p.benefits} tone="light" layout="row" />
          </div>
        </div>
      </Container>

      <div className="mt-16 md:mt-24">
        <Container className="flex items-center justify-end gap-2">
          <CarouselButton label="Previous" disabled={edge.start} onClick={() => scrollByCard(-1)}>
            <ArrowLeft size={18} weight="bold" />
          </CarouselButton>
          <CarouselButton label="Next" disabled={edge.end} onClick={() => scrollByCard(1)}>
            <ArrowRight size={18} weight="bold" />
          </CarouselButton>
        </Container>

        <ul
          ref={track}
          onScroll={syncEdges}
          aria-label={`${p.label} features`}
          className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth scroll-px-5 px-5 pb-4 md:scroll-px-[max(2rem,calc((100vw_-_1280px)/2_+_2rem))] md:px-[max(2rem,calc((100vw_-_1280px)/2_+_2rem))]"
        >
          {p.features.map((f, i) => (
            <Reveal
              as="li"
              key={f.title}
              delay={Math.min(i, 3) * 0.06}
              className="w-[82vw] shrink-0 snap-start sm:w-[420px]"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-card bg-surface-2">
                <div className={cn('flex aspect-[16/11] items-center justify-center overflow-hidden p-6', TINTS[i])}>
                  <div
                    className={cn(
                      'overflow-hidden rounded-media shadow-lift transition-transform duration-[900ms] ease-spring group-hover:-translate-y-1.5 group-hover:scale-[1.03]',
                      f.image === 'bento-inbox-configurable.png' || f.image === 'bento-inbox-omnichannel.png' ? 'w-[58%]' : 'w-full',
                    )}
                  >
                    <ProductImage file={f.image!} sizes="420px" />
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-h3 font-semibold text-ink">{f.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-body">{f.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function CarouselButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-2 text-ink transition-[background-color,opacity,transform] duration-300 ease-spring hover:bg-surface-3 active:scale-95 disabled:opacity-35"
    >
      {children}
    </button>
  )
}

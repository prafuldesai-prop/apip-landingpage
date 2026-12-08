'use client'

import type { Feature } from '@/content/landing'
import { cn } from '@/lib/cn'
import { ProductImage } from './product-image'
import { Reveal } from './reveal'
import { useSpotlight } from './use-spotlight'

/** Copy on top, product art bleeding to the bottom edge. */
export function FeatureCard({
  feature,
  tint = 'bg-tint-blue',
  delay = 0,
  className,
}: {
  feature: Feature
  tint?: string
  delay?: number
  className?: string
}) {
  const spot = useSpotlight<HTMLDivElement>()
  return (
    <Reveal delay={delay} className={cn('h-full', className)}>
      <div
        ref={spot.ref}
        onPointerMove={spot.onPointerMove}
        className="spotlight group flex h-full flex-col overflow-hidden rounded-card bg-surface-2"
      >
        <div className="relative z-[2] p-7 pb-6 md:p-8 md:pb-7">
          <h3 className="text-h3 font-semibold text-ink">{feature.title}</h3>
          <p className="mt-2 max-w-[46ch] text-[15.5px] leading-relaxed text-body">{feature.body}</p>
        </div>
        <div className={cn('relative mt-auto overflow-hidden', tint)}>
          <div className="transition-transform duration-[900ms] ease-spring group-hover:-translate-y-1.5 group-hover:scale-[1.025]">
            <ProductImage file={feature.image!} sizes="(min-width: 1024px) 720px, 100vw" />
          </div>
        </div>
      </div>
    </Reveal>
  )
}

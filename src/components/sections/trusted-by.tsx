import Image from 'next/image'
import { trusted } from '@/content/landing'
import { asset } from '@/lib/assets'
import { Container } from '@/components/ui/container'

/** Logo marquee (the page's only marquee). Duplicated track = seamless -50% loop. */
export function TrustedBy() {
  const track = [...trusted.logos, ...trusted.logos, ...trusted.logos, ...trusted.logos]
  return (
    <section aria-label={trusted.label} className="border-y border-line bg-surface py-10">
      <Container>
        <p className="text-center text-[15px] font-medium text-muted">{trusted.label}</p>
      </Container>
      <div className="relative mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
          {track.map((l, i) => {
            const clone = i >= trusted.logos.length
            return (
              <li key={i} className="px-9 md:px-12" aria-hidden={clone || undefined}>
                <Image
                  src={asset(l.src)}
                  alt={clone ? '' : l.alt}
                  width={l.w}
                  height={l.h}
                  unoptimized
                  loading="eager"
                  className="h-10 w-auto opacity-50 brightness-0 transition-opacity duration-500 hover:opacity-85 md:h-11"
                />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

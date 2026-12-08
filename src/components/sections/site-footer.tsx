import {
  CaretDown,
  FacebookLogo,
  Globe,
  InstagramLogo,
  LinkedinLogo,
  XLogo,
  YoutubeLogo,
} from '@phosphor-icons/react/dist/ssr'
import type { Icon } from '@phosphor-icons/react'
import { footer } from '@/content/landing'
import { Container } from '@/components/ui/container'
import { LogoMark } from '@/components/ui/logo-mark'

const SOCIAL: Record<string, Icon> = {
  instagram: InstagramLogo,
  facebook: FacebookLogo,
  x: XLogo,
  youtube: YoutubeLogo,
  linkedin: LinkedinLogo,
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <LogoMark />
              <span className="text-[19px] font-bold tracking-tight">{footer.brand}</span>
            </div>
            <p className="mt-4 max-w-[30ch] text-[15.5px] leading-relaxed text-body">{footer.tagline}</p>
            <button
              type="button"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold text-ink shadow-[0_0_0_1px_var(--color-line-strong)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_var(--color-ink)]"
            >
              <Globe size={16} />
              {footer.language}
              <CaretDown size={12} weight="bold" className="text-muted" />
            </button>
            <ul className="mt-6 flex gap-2">
              {footer.socials.map((s) => {
                const Icon = SOCIAL[s.name]
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      aria-label={s.name}
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-[transform,background-color] duration-500 ease-spring hover:-translate-y-0.5 hover:bg-accent"
                    >
                      <Icon size={16} weight="fill" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {footer.columns.map((c) => (
              <div key={c.title}>
                <h3 className="text-[15px] font-semibold text-ink">{c.title}</h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-[14.5px] text-body transition-colors duration-300 hover:text-accent">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-16 border-t border-line pt-8 text-[13.5px] text-muted">{footer.legal}</p>
      </Container>
    </footer>
  )
}

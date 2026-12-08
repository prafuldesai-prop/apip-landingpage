import { testimonialGodtlevert, testimonialRebag } from '@/content/landing'
import { SiteHeader } from '@/components/sections/site-header'
import { Hero } from '@/components/sections/hero'
import { TrustedBy } from '@/components/sections/trusted-by'
import { Automation } from '@/components/sections/automation'
import { Messenger } from '@/components/sections/messenger'
import { Inbox } from '@/components/sections/inbox'
import { StatementQuote, CardQuote } from '@/components/sections/testimonials'
import { Platform } from '@/components/sections/platform'
import { FinalCta } from '@/components/sections/final-cta'
import { SiteFooter } from '@/components/sections/site-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustedBy />
        <Automation />
        <Messenger />
        <Inbox />
        <StatementQuote t={testimonialRebag} />
        <Platform />
        <CardQuote t={testimonialGodtlevert} />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}

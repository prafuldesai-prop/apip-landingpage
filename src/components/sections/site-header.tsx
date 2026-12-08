'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { nav } from '@/content/landing'
import { Button } from '@/components/ui/button'
import { LogoMark } from '@/components/ui/logo-mark'
import { cn } from '@/lib/cn'
import { ease } from '@/lib/motion'

export function SiteHeader() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const next = v > 16
    if (next !== scrolled) setScrolled(next)
  })

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-500 ease-spring',
          scrolled || open ? 'bg-white/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between gap-6 px-5 md:px-8">
          <a href="#top" className="flex items-center gap-2.5" aria-label={nav.brand}>
            <LogoMark />
            <span className="text-[18px] font-bold tracking-tight">{nav.brand}</span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {nav.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="rounded-full px-3.5 py-2 text-[15px] font-medium text-body transition-colors duration-300 hover:bg-surface-2 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={nav.secondary.href}
              className="hidden h-10 items-center rounded-full px-4 text-[14.5px] font-semibold text-ink shadow-[0_0_0_1px_var(--color-line-strong)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_var(--color-ink)] md:inline-flex"
            >
              {nav.secondary.label}
            </a>
            <Button href={nav.primary.href} size="sm" className="hidden sm:inline-flex">
              {nav.primary.label}
            </Button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 lg:hidden"
            >
              <span className={cn('absolute h-[1.5px] w-4 rounded-full bg-ink transition-transform duration-500 ease-spring', open ? 'rotate-45' : '-translate-y-[4px]')} />
              <span className={cn('absolute h-[1.5px] w-4 rounded-full bg-ink transition-transform duration-500 ease-spring', open ? '-rotate-45' : 'translate-y-[4px]')} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: ease.out }}
            className="fixed inset-0 z-30 flex flex-col bg-white/90 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {nav.links.map((l, i) => (
                <div key={l.label} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: 48, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 24, opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.05 + i * 0.05, ease: ease.out }}
                    className="block py-2.5 text-[34px] font-semibold tracking-tight text-ink"
                  >
                    {l.label}
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: ease.out }}
              className="mt-auto flex flex-col gap-3"
            >
              <Button href={nav.primary.href} className="justify-between">{nav.primary.label}</Button>
              <Button href={nav.secondary.href} variant="secondary" className="justify-between">{nav.secondary.label}</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

'use client'

import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'inverse' | 'ghost-inverse'
type Size = 'sm' | 'md'

const variants: Record<Variant, { root: string; island: string }> = {
  primary: {
    root: 'bg-accent text-white shadow-cta hover:bg-accent-hover',
    island: 'bg-white/15 text-white',
  },
  secondary: {
    root: 'bg-surface text-ink shadow-[0_0_0_1px_var(--color-line-strong)] hover:shadow-[0_0_0_1px_var(--color-ink)]',
    island: 'bg-surface-2 text-ink',
  },
  inverse: {
    root: 'bg-white text-ink hover:bg-white/90',
    island: 'bg-accent text-white',
  },
  'ghost-inverse': {
    root: 'bg-white/5 text-white shadow-[0_0_0_1px_rgb(255_255_255/0.3)] hover:bg-white/10',
    island: 'bg-white/15 text-white',
  },
}

const sizes: Record<Size, { root: string; island: string }> = {
  sm: { root: 'h-10 gap-2 pl-4 pr-1.5 text-[14px]', island: 'h-7 w-7' },
  md: { root: 'h-[52px] gap-3 pl-6 pr-2 text-[15.5px]', island: 'h-9 w-9' },
}

/** Pill CTA with a nested arrow "island" and a light magnetic pull. */
export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: Variant
  size?: Size
  className?: string
}) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })
  const strength = size === 'sm' ? 0.12 : 0.2

  return (
    <motion.a
      href={href}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      className={cn(
        'group relative inline-flex shrink-0 items-center whitespace-nowrap rounded-full font-semibold transition-[background-color,box-shadow] duration-500 ease-spring active:scale-[0.97]',
        sizes[size].root,
        variants[variant].root,
        className,
      )}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          'flex items-center justify-center rounded-full transition-transform duration-500 ease-spring group-hover:scale-105',
          sizes[size].island,
          variants[variant].island,
        )}
      >
        <span className="relative block h-4 w-4 overflow-hidden">
          <ArrowRight size={16} weight="bold" className="absolute inset-0 transition-transform duration-500 ease-spring group-hover:translate-x-5" />
          <ArrowRight size={16} weight="bold" className="absolute inset-0 -translate-x-5 transition-transform duration-500 ease-spring group-hover:translate-x-0" />
        </span>
      </span>
    </motion.a>
  )
}

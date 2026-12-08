'use client'

import { motion, useReducedMotion } from 'motion/react'
import { ease } from '@/lib/motion'

type Tag = 'div' | 'li' | 'p' | 'h2' | 'span' | 'figure'

/** Fade-up and de-blur when entering the viewport. Paces the reading order. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
  as?: Tag
}) {
  const reduce = useReducedMotion()
  const Component = motion[as]
  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: ease.out }}
    >
      {children}
    </Component>
  )
}

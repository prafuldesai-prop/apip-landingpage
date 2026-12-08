'use client'

import { motion, useReducedMotion } from 'motion/react'
import { Check } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/lib/cn'
import { ease, spring } from '@/lib/motion'

export function CheckList({
  items,
  tone = 'dark',
  layout = 'stack',
}: {
  items: string[]
  tone?: 'dark' | 'light'
  layout?: 'stack' | 'row'
}) {
  const reduce = useReducedMotion()
  return (
    <ul className={layout === 'row' ? 'grid gap-5 md:grid-cols-3 md:gap-8' : 'flex flex-col gap-4'}>
      {items.map((item, i) => (
        <motion.li
          key={item}
          initial={reduce ? false : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, delay: i * 0.1, ease: ease.out }}
          className="flex items-start gap-3"
        >
          <motion.span
            initial={reduce ? false : { scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ ...spring.pop, delay: 0.1 + i * 0.1 }}
            className={cn(
              'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
              tone === 'dark' ? 'bg-accent text-white' : 'bg-white text-accent',
            )}
          >
            <Check size={13} weight="bold" />
          </motion.span>
          <span className={cn('text-[16px] leading-snug', tone === 'dark' ? 'text-ink' : 'text-white/90')}>{item}</span>
        </motion.li>
      ))}
    </ul>
  )
}

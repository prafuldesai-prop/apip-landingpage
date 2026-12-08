'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { ProductImage } from '@/components/ui/product-image'
import { asset } from '@/lib/assets'
import { cn } from '@/lib/cn'
import { ease } from '@/lib/motion'

type Logo = { src: string; alt: string; w: number; h: number }
type Tile = { logo: Logo; shot: string; tint: string }

const RADIUS = 200 // px around the cursor that flips tiles
const RIPPLE = 1.6 // ms of delay per px of distance, so nearer tiles turn first
const HOLD = 1700 // ms a tile stays turned after the cursor leaves it
const IDLE_AFTER = 2500 // ms without pointer movement before the idle wave starts
const WAVE_EVERY = 900 // ms between idle-wave flips

const SIDE = 12 // 2 walls x 2 columns x 3 tiles (xl and up)
const ROW = 6 // strip under the copy (below xl)
const TINTS = ['bg-tint-blue', 'bg-tint-lilac', 'bg-tint-mint', 'bg-tint-sand', 'bg-tint-coral', 'bg-tint-blue']

/**
 * Flip-tile wall. Customer logos on the front, product shots on the back.
 * Tiles near the cursor turn over with a distance-based ripple and turn back
 * after a beat; when the pointer is idle (or on touch) a slow wave keeps them
 * turning one by one. Off under reduced motion.
 */
export function FlipWall({
  logos,
  shots,
  children,
  className,
}: {
  logos: Logo[]
  shots: string[]
  children: React.ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  const n = SIDE + ROW
  const tiles: Tile[] = Array.from({ length: n }, (_, i) => ({
    logo: logos[(i * 5) % logos.length],
    shot: shots[i % shots.length],
    tint: TINTS[i % TINTS.length],
  }))

  const [flipped, setFlipped] = useState<boolean[]>(() => Array(n).fill(false))
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const pending = useRef(new Map<number, number>())
  const backs = useRef(new Map<number, number>())
  const lastMove = useRef(0)
  const point = useRef<{ x: number; y: number } | null>(null)
  const frame = useRef(0)
  const wave = useRef(-1)

  const set = (i: number, v: boolean) => setFlipped((f) => (f[i] === v ? f : f.map((x, k) => (k === i ? v : x))))

  const trigger = (i: number, delay: number) => {
    window.clearTimeout(backs.current.get(i))
    backs.current.set(i, window.setTimeout(() => set(i, false), delay + HOLD))
    if (pending.current.has(i)) return
    pending.current.set(
      i,
      window.setTimeout(() => {
        pending.current.delete(i)
        set(i, true)
      }, delay),
    )
  }

  const visible = () =>
    refs.current.flatMap((el, i) => {
      if (!el) return []
      const r = el.getBoundingClientRect()
      return r.width > 0 ? [{ i, r }] : []
    })

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    lastMove.current = performance.now()
    point.current = { x: e.clientX, y: e.clientY }
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      const p = point.current
      if (!p) return
      for (const { i, r } of visible()) {
        const d = Math.hypot(r.left + r.width / 2 - p.x, r.top + r.height / 2 - p.y)
        if (d < RADIUS) trigger(i, d * RIPPLE)
      }
    })
  }

  // Idle wave: one tile at a time, in order, whenever the cursor is still or absent.
  useEffect(() => {
    if (reduce) return
    const pend = pending.current
    const back = backs.current
    const id = window.setInterval(() => {
      if (performance.now() - lastMove.current < IDLE_AFTER) return
      const vis = visible()
      if (!vis.length) return
      wave.current = (wave.current + 1) % vis.length
      trigger(vis[wave.current].i, 0)
    }, WAVE_EVERY)
    return () => {
      window.clearInterval(id)
      cancelAnimationFrame(frame.current)
      pend.forEach(window.clearTimeout)
      back.forEach(window.clearTimeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce])

  const tile = (i: number, cls?: string) => (
    <FlipTile
      key={i}
      tile={tiles[i]}
      flipped={!reduce && flipped[i]}
      onTap={() => !reduce && trigger(i, 0)}
      refCb={(el) => {
        refs.current[i] = el
      }}
      className={cls}
    />
  )

  const column = (from: number, offset: boolean) => (
    <div className={cn('flex flex-col gap-3.5', offset && 'mt-[72px]')}>
      {[0, 1, 2].map((k) => tile(from + k))}
    </div>
  )

  return (
    <div onPointerMove={onPointerMove} className={cn('relative', className)}>
      {/* Side walls, Intercom-style, bleeding off both edges */}
      <div className="absolute left-[-2%] top-[19%] z-0 hidden w-[calc(2*clamp(110px,9.5vw,142px)+0.875rem)] grid-cols-2 gap-3.5 xl:grid">
        {column(0, false)}
        {column(3, true)}
      </div>
      <div className="absolute right-[-2%] top-[19%] z-0 hidden w-[calc(2*clamp(110px,9.5vw,142px)+0.875rem)] grid-cols-2 gap-3.5 xl:grid">
        {column(6, true)}
        {column(9, false)}
      </div>

      {children}

      {/* Below xl: a strip of tiles under the copy */}
      <div className="relative z-10 mx-auto mt-12 flex max-w-[640px] justify-center gap-2.5 px-5 xl:hidden">
        {Array.from({ length: ROW }, (_, k) => tile(SIDE + k, cn('w-[clamp(64px,14vw,96px)] shrink-0', k >= 4 && 'hidden sm:block')))}
      </div>
    </div>
  )
}

function FlipTile({
  tile,
  flipped,
  onTap,
  refCb,
  className,
}: {
  tile: Tile
  flipped: boolean
  onTap: () => void
  refCb: (el: HTMLDivElement | null) => void
  className?: string
}) {
  return (
    <div ref={refCb} aria-hidden="true" onClick={onTap} className={cn('[perspective:900px]', className)}>
      <motion.div
        className="relative aspect-square w-full [transform-style:preserve-3d]"
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.85, ease: ease.spring }}
      >
        {/* Front: customer logo */}
        <div className="absolute inset-0 flex items-center justify-center rounded-card bg-white shadow-[0_0_0_1px_var(--color-line),0_18px_36px_-20px_rgb(2_9_58/0.25)] [backface-visibility:hidden]">
          <Image
            src={asset(tile.logo.src)}
            alt=""
            width={tile.logo.w}
            height={tile.logo.h}
            unoptimized
            loading="eager"
            draggable={false}
            className="h-auto max-h-[30%] w-auto max-w-[60%] select-none opacity-60 brightness-0"
          />
        </div>
        {/* Back: product shot */}
        <div
          className={cn(
            'absolute inset-0 flex items-center justify-center overflow-hidden rounded-card p-2.5 shadow-[0_0_0_1px_var(--color-line),0_18px_36px_-20px_rgb(2_9_58/0.3)] [backface-visibility:hidden] [transform:rotateY(180deg)]',
            tile.tint,
          )}
        >
          <div className="w-full overflow-hidden rounded-[0.6rem] shadow-lift">
            <ProductImage file={tile.shot} sizes="160px" loading="eager" />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

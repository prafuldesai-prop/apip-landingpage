'use client'

import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { Cursor as CursorIcon, Pause, Play } from '@phosphor-icons/react/dist/ssr'
import { ProductImage } from '@/components/ui/product-image'
import { cn } from '@/lib/cn'
import { ease } from '@/lib/motion'
import { SCENES, type CursorStep, type Layer, type Scene } from './scenes'

/**
 * The film clock. One motion value (seconds into the current scene) drives
 * every layer through useTransform, so playback runs outside React renders
 * and pause/resume is exact.
 */
export function useFilm() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const time = useMotionValue(0)
  const frameRef = useRef<HTMLDivElement>(null)
  const inView = useInView(frameRef, { amount: 0.3 })
  const playing = !reduce && !userPaused && inView
  const scene = SCENES[index]

  // Reduced motion: show each scene's finished composition, no autoplay.
  useEffect(() => {
    time.set(reduce ? scene.duration : 0)
  }, [index, reduce, scene.duration, time])

  useAnimationFrame((_, delta) => {
    if (!playing) return
    const next = time.get() + Math.min(delta, 64) / 1000
    if (next >= scene.duration) {
      time.set(0)
      setIndex((i) => (i + 1) % SCENES.length)
    } else {
      time.set(next)
    }
  })

  const progress = useTransform(time, (t) => Math.min(t / scene.duration, 1))

  return {
    index,
    scene,
    time,
    progress,
    playing,
    userPaused,
    reduce: !!reduce,
    frameRef,
    select: (i: number) => {
      time.set(0)
      setIndex(i)
    },
    togglePause: () => setUserPaused((p) => !p),
  }
}

export type Film = ReturnType<typeof useFilm>

/* ---------------------------------------------------------------- frame */

export function ProductFilm({ film, className }: { film: Film; className?: string }) {
  const { scene, time, frameRef } = film
  return (
    <div
      ref={frameRef}
      className={cn(
        'relative aspect-[16/11] w-full overflow-hidden rounded-panel shadow-[0_0_0_1px_var(--color-line)]',
        className,
      )}
      role="img"
      aria-label={`Product preview: ${scene.chip}`}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={scene.id}
          className="absolute inset-0"
          style={{ background: scene.tint }}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.985 }}
          transition={{ duration: 0.7, ease: ease.out }}
        >
          <SceneArt scene={scene} time={time} />
        </motion.div>
      </AnimatePresence>

      <button
        type="button"
        onClick={film.togglePause}
        aria-label={film.userPaused ? 'Play product preview' : 'Pause product preview'}
        className="absolute bottom-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-ink shadow-float backdrop-blur-md transition-transform duration-300 ease-spring hover:scale-105 active:scale-95"
      >
        {film.userPaused ? <Play size={16} weight="fill" /> : <Pause size={16} weight="fill" />}
      </button>
    </div>
  )
}

function SceneArt({ scene, time }: { scene: Scene; time: MotionValue<number> }) {
  const push = useTransform(time, [0, scene.duration], scene.base.push)
  const baseIn = useTransform(time, [0, 0.8], [0, 1], { ease: easeOutCubic })
  const baseY = useTransform(baseIn, [0, 1], [24, 0])

  return (
    <>
      {scene.dark && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_30%,var(--color-stage-2),transparent_70%)]"
        />
      )}
      <motion.div
        className="absolute will-change-transform"
        style={{
          left: `${scene.base.x}%`,
          top: `${scene.base.y}%`,
          width: `${scene.base.w}%`,
          scale: push,
          opacity: baseIn,
          y: baseY,
          transformOrigin: '50% 40%',
        }}
      >
        <div
          className="overflow-hidden"
          style={{
            borderRadius: scene.base.radius ?? 0,
            boxShadow: scene.base.radius ? 'var(--shadow-float)' : undefined,
          }}
        >
          <ProductImage file={scene.base.file} sizes="(min-width: 1024px) 760px, 100vw" priority={scene.id === 'automation'} />
        </div>
      </motion.div>

      {scene.layers.map((layer) => (
        <FilmLayer key={layer.file} layer={layer} time={time} />
      ))}

      <Cursor steps={scene.cursor} time={time} dark={scene.dark} />
    </>
  )
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}
function easeOutBack(t: number) {
  const c1 = 1.4
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

function FilmLayer({ layer, time }: { layer: Layer; time: MotionValue<number> }) {
  const p = useTransform(time, [layer.at, layer.at + 0.75], [0, 1], { clamp: true })
  const eased = useTransform(p, easeOutBack)
  const opacity = useTransform(p, [0, 0.4], [0, 1])
  const from = layer.from ?? 'up'
  const x = useTransform(eased, [0, 1], from === 'left' ? [-40, 0] : from === 'right' ? [40, 0] : [0, 0])
  const y = useTransform(eased, [0, 1], from === 'up' ? [36, 0] : [0, 0])
  const scale = useTransform(eased, [0, 1], from === 'scale' ? [0.86, 1] : [0.97, 1])
  // Gentle idle float once settled, so the frame never looks frozen.
  const float = useTransform(time, (t) => (t > layer.at + 0.75 ? Math.sin((t - layer.at) * 1.4) * 3 : 0))
  const yTotal = useTransform(() => y.get() + float.get())

  return (
    <motion.div
      className="absolute will-change-transform"
      style={{
        left: `${layer.x}%`,
        top: `${layer.y}%`,
        width: `${layer.w}%`,
        zIndex: layer.z ?? 2,
        opacity,
        x,
        y: yTotal,
        scale,
      }}
    >
      <div className="overflow-hidden bg-surface shadow-float" style={{ borderRadius: layer.radius ?? 14 }}>
        <ProductImage file={layer.file} sizes="(min-width: 1024px) 380px, 50vw" />
      </div>
    </motion.div>
  )
}

/* ---------------------------------------------------------------- cursor */

function Cursor({ steps, time, dark }: { steps: CursorStep[]; time: MotionValue<number>; dark?: boolean }) {
  const times = steps.map((s) => s.at)
  // Wrapper fills the frame, so translate % == % of the frame.
  const x = useTransform(time, times, steps.map((s) => `${s.x}%`), { ease: ease_inOut(steps.length) })
  const y = useTransform(time, times, steps.map((s) => `${s.y}%`), { ease: ease_inOut(steps.length) })
  const opacity = useTransform(time, [0, steps[0].at], [0, 1])
  const press = useTransform(time, (t) => {
    const near = steps.some((s) => s.click && t >= s.at - 0.02 && t <= s.at + 0.16)
    return near ? 0.82 : 1
  })

  return (
    <>
      {steps
        .filter((s) => s.click)
        .map((s) => (
          <Ripple key={s.at} step={s} time={time} dark={dark} />
        ))}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10" style={{ x, y, opacity }}>
        <motion.span
          className="block"
          style={{
            scale: press,
            transformOrigin: '20% 15%',
            filter: dark
              ? 'drop-shadow(0 0 1px #0b1124) drop-shadow(0 4px 8px rgb(0 0 0 / 0.35))'
              : 'drop-shadow(0 0 1.5px #ffffff) drop-shadow(0 4px 8px rgb(10 30 90 / 0.3))',
          }}
        >
          <CursorIcon size={24} weight="fill" color={dark ? '#ffffff' : '#0b1124'} />
        </motion.span>
      </motion.div>
    </>
  )
}

function ease_inOut(n: number) {
  const curve = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  return Array.from({ length: Math.max(n - 1, 1) }, () => curve)
}

function Ripple({ step, time, dark }: { step: CursorStep; time: MotionValue<number>; dark?: boolean }) {
  const scale = useTransform(time, [step.at, step.at + 0.6], [0.3, 1.8], { clamp: true })
  const opacity = useTransform(time, [step.at - 0.01, step.at, step.at + 0.6], [0, 0.55, 0])
  return (
    <motion.span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute z-10 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full',
        dark ? 'bg-white/40' : 'bg-accent/35',
      )}
      style={{ left: `${step.x}%`, top: `${step.y}%`, scale, opacity }}
    />
  )
}

/* ---------------------------------------------------------------- chapter chips */

export function FilmChapters({
  film,
  className,
  variant = 'chips',
}: {
  film: Film
  className?: string
  /** chips: loose pills. bar: one floating white pill holding all chapters. */
  variant?: 'chips' | 'bar'
}) {
  const bar = variant === 'bar'
  return (
    <div
      role="tablist"
      aria-label="Product preview chapters"
      className={cn(
        bar
          ? 'no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-[0_0_0_1px_var(--color-line),0_12px_30px_-12px_rgb(2_9_58/0.18)]'
          : 'flex flex-wrap gap-2',
        className,
      )}
    >
      {SCENES.map((s, i) => {
        const active = i === film.index
        return (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => film.select(i)}
            className={cn(
              'relative isolate h-10 shrink-0 overflow-hidden whitespace-nowrap rounded-full px-4 text-[14px] font-semibold transition-[color,box-shadow,background-color] duration-300',
              active
                ? 'bg-accent-soft text-accent shadow-[0_0_0_1px_rgb(0_87_255/0.25)]'
                : bar
                  ? 'text-body hover:bg-surface-2 hover:text-ink'
                  : 'bg-surface-2 text-body hover:bg-surface-3 hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 -z-10 w-full origin-left bg-accent/12"
                style={{ scaleX: film.reduce ? 1 : film.progress }}
              />
            )}
            {s.chip}
          </button>
        )
      })}
    </div>
  )
}

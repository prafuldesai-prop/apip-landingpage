import { cn } from '@/lib/cn'

/** Pillar label. The page's only small-caps label family (one per pillar). */
export function Label({ children, tone = 'dark' }: { children: React.ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 font-mono text-[11.5px] font-medium uppercase tracking-[0.14em]',
        tone === 'dark' ? 'bg-accent-soft text-accent' : 'bg-white/10 text-white/80',
      )}
    >
      {children}
    </span>
  )
}

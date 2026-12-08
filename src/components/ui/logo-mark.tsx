import { cn } from '@/lib/cn'

export function LogoMark({ letter = 'A', className }: { letter?: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-8 w-8 items-center justify-center rounded-[9px] bg-navy text-[15px] font-bold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]',
        className,
      )}
    >
      {letter}
    </span>
  )
}

import { ArrowUpRight } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/lib/cn'

export function TextLink({
  href,
  children,
  tone = 'dark',
  className,
}: {
  href: string
  children: React.ReactNode
  tone?: 'dark' | 'light'
  className?: string
}) {
  return (
    <a
      href={href}
      className={cn(
        'group inline-flex items-center gap-1.5 text-[15.5px] font-semibold',
        tone === 'dark' ? 'text-accent' : 'text-accent-ink',
        className,
      )}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 ease-spring group-hover:bg-[length:100%_1.5px]">
        {children}
      </span>
      <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}

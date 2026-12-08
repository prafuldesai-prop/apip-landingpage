import { cn } from '@/lib/cn'
import { Label } from './label'
import { Reveal } from './reveal'
import { TextLink } from './text-link'

/** Pillar heading: label, title, body, link. Centered (monday-style) or left. */
export function SectionHeading({
  label,
  title,
  body,
  link,
  align = 'center',
  tone = 'dark',
  className,
}: {
  label: string
  title: string
  body: string
  link?: { label: string; href: string }
  align?: 'center' | 'left'
  tone?: 'dark' | 'light'
  className?: string
}) {
  const center = align === 'center'
  return (
    <div className={cn(center && 'mx-auto text-center', className)}>
      <Reveal>
        <Label tone={tone}>{label}</Label>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          className={cn(
            'mt-5 text-h2 font-semibold',
            tone === 'dark' ? 'text-ink' : 'text-white',
            center ? 'mx-auto max-w-[22ch]' : 'max-w-[18ch]',
          )}
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p
          className={cn(
            'mt-5 max-w-[60ch] text-lead',
            tone === 'dark' ? 'text-body' : 'text-white/70',
            center && 'mx-auto',
          )}
        >
          {body}
        </p>
      </Reveal>
      {link && (
        <Reveal delay={0.15} className="mt-6">
          <TextLink href={link.href} tone={tone}>
            {link.label}
          </TextLink>
        </Reveal>
      )}
    </div>
  )
}

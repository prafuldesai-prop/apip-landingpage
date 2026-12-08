import Image from 'next/image'
import { asset, dims } from '@/lib/assets'
import { cn } from '@/lib/cn'

/** next/image wrapper for the product art. Sizes come from lib/assets. */
export function ProductImage({
  file,
  alt = '',
  sizes = '(min-width: 1280px) 1200px, 100vw',
  priority = false,
  loading,
  className,
}: {
  file: string
  alt?: string
  sizes?: string
  priority?: boolean
  loading?: 'eager' | 'lazy'
  className?: string
}) {
  const [w, h] = dims(file)
  return (
    <Image
      src={asset(file)}
      alt={alt}
      width={w}
      height={h}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : loading}
      draggable={false}
      className={cn('block h-auto w-full select-none', className)}
    />
  )
}

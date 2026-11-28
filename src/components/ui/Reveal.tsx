import type { CSSProperties, ComponentPropsWithoutRef, ElementType } from 'react'
import { useInView } from '@/hooks/useInView'
import { cn } from '@/lib/cn'

const STAGGER_MS = 90
const MAX_STAGGER = 8

type RevealProps<T extends ElementType> = {
  as?: T
  /** Position among siblings, used to stagger the entrance. */
  index?: number
} & Omit<ComponentPropsWithoutRef<T>, 'as'>

/** Fades and slides its content in the first time it enters the viewport. */
export function Reveal<T extends ElementType = 'div'>({
  as,
  index = 0,
  className,
  style,
  ...props
}: RevealProps<T>) {
  const Component: ElementType = as ?? 'div'
  const [ref, visible] = useInView<HTMLElement>()
  const delay = { '--reveal-delay': `${Math.min(index, MAX_STAGGER) * STAGGER_MS}ms` } as CSSProperties

  return (
    <Component
      ref={ref}
      data-visible={visible}
      className={cn('reveal', className)}
      style={{ ...delay, ...style }}
      {...props}
    />
  )
}

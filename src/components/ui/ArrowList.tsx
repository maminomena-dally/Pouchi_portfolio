import { cn } from '@/lib/cn'

interface ArrowListProps {
  items: readonly string[]
  variant?: 'light' | 'dark'
  className?: string
}

/** Bullet list where each item is prefixed by an accent arrow. */
export function ArrowList({ items, variant = 'light', className }: ArrowListProps) {
  const dark = variant === 'dark'
  return (
    <ul className={cn('m-0 flex list-none flex-col p-0', !dark && 'gap-2.5', className)}>
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            'flex leading-snug',
            dark ? 'gap-3.5 border-b border-body py-3.5 text-[17px]' : 'gap-3 text-base',
          )}
        >
          <span aria-hidden="true" className={dark ? 'text-accent-soft' : 'text-accent'}>
            →
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

type IconButtonProps = ComponentPropsWithoutRef<'button'> & {
  /** Accessible name, required since the button only shows an icon. */
  label: string
  variant?: 'outline' | 'solid'
}

/** Round 44px button (touch-target friendly) for icon-only actions. */
export function IconButton({ label, variant = 'outline', className, type = 'button', ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        'flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-200',
        variant === 'outline' ? 'border border-ink hover:bg-ink hover:text-cream' : 'bg-ink text-cream',
        className,
      )}
      {...props}
    />
  )
}

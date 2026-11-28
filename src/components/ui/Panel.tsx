import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

/** Frosted card with ink border and accent shadow. */
export function Panel({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[20px] border border-ink bg-white/80 shadow-card backdrop-blur-[10px]',
        className,
      )}
      {...props}
    />
  )
}

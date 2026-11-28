import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

/** Centered, max-width page container with horizontal gutters. */
export function Container({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-6', className)} {...props} />
}

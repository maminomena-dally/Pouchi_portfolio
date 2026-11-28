import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'

const variants = {
  accent: 'bg-accent text-white hover:text-white',
  dark: 'bg-ink text-cream hover:text-cream',
  outline: 'border border-ink text-ink hover:text-accent',
} as const

const sizes = {
  sm: 'h-11 px-4 text-sm gap-1.5',
  md: 'px-[22px] py-3.5 text-[15px] gap-2',
  lg: 'px-[26px] py-4 text-base gap-2.5',
  block: 'min-h-[52px] w-full justify-center text-[15px] gap-2',
} as const

export type ButtonVariant = keyof typeof variants
export type ButtonSize = keyof typeof sizes

function buttonClasses(variant: ButtonVariant = 'accent', size: ButtonSize = 'md', lift = true) {
  return cn(
    'inline-flex items-center rounded-full font-medium transition-transform duration-200 cursor-pointer',
    lift && 'hover:-translate-y-[3px]',
    variants[variant],
    sizes[size],
  )
}

type ButtonLinkProps = ComponentPropsWithoutRef<'a'> & {
  variant?: ButtonVariant
  size?: ButtonSize
  lift?: boolean
}

/** Pill-shaped call-to-action link. */
export function ButtonLink({ variant, size, lift, className, ...props }: ButtonLinkProps) {
  return <a className={cn(buttonClasses(variant, size, lift), className)} {...props} />
}

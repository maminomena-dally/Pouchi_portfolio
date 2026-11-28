import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

const tones = {
  accent: 'text-accent-strong',
  soft: 'text-accent-soft',
  muted: 'text-muted',
  mutedDark: 'text-muted-dark',
} as const

export type EyebrowTone = keyof typeof tones

interface EyebrowProps {
  children: ReactNode
  tone?: EyebrowTone
  className?: string
}

/** Small monospace uppercase label placed above titles. */
export function Eyebrow({ children, tone = 'accent', className }: EyebrowProps) {
  return (
    <span className={cn('font-mono text-xs tracking-[0.1em] uppercase', tones[tone], className)}>
      {children}
    </span>
  )
}

import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

const tones = {
  default: 'border-line text-muted',
  onAccent: 'border-white/60',
  subtle: 'border-ink/20',
} as const

interface ChipProps {
  children: ReactNode
  tone?: keyof typeof tones
  size?: 'sm' | 'md'
  className?: string
}

/** Outlined pill used for tags and keywords. */
export function Chip({ children, tone = 'default', size = 'md', className }: ChipProps) {
  return (
    <span
      className={cn(
        'rounded-full border',
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-[5px] text-[13px]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

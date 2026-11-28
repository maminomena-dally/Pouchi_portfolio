import { cn } from '@/lib/cn'

interface StatusDotProps {
  pulse?: boolean
  className?: string
}

/** Small green "available" indicator. */
export function StatusDot({ pulse = false, className }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('inline-block size-[7px] shrink-0 rounded-full bg-success', pulse && 'animate-pulse-dot', className)}
    />
  )
}

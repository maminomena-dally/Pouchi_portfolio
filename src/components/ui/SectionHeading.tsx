import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Eyebrow, type EyebrowTone } from './Eyebrow'

const sizes = {
  md: 'text-[clamp(40px,6vw,72px)] leading-[0.95] tracking-[-0.02em]',
  xl: 'text-[clamp(52px,9vw,128px)] leading-[0.9] tracking-[-0.03em]',
} as const

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  /** Optional text shown to the right of the title on wide screens. */
  aside?: ReactNode
  size?: keyof typeof sizes
  eyebrowTone?: EyebrowTone
  id?: string
}

/** Eyebrow + large serif heading shared by every section. */
export function SectionHeading({
  eyebrow,
  title,
  aside,
  size = 'md',
  eyebrowTone = 'accent',
  id,
}: SectionHeadingProps) {
  const heading = (
    <div className={cn('flex flex-col', size === 'xl' ? 'gap-5' : 'gap-3')}>
      <Eyebrow tone={eyebrowTone}>{eyebrow}</Eyebrow>
      <h2 id={id} className={cn('m-0 font-serif font-normal [&_em]:italic', sizes[size])}>
        {title}
      </h2>
    </div>
  )

  if (!aside) return heading

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      {heading}
      <p className="m-0 max-w-[34ch] text-base leading-normal text-muted">{aside}</p>
    </div>
  )
}

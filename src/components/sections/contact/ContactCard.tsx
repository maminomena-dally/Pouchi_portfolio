import type { ReactNode } from 'react'
import { Eyebrow, Reveal } from '@/components/ui'

const card =
  'flex cursor-pointer flex-col gap-3.5 border border-line-dark p-7 text-left text-cream transition-colors duration-150 hover:border-cream hover:text-cream'

interface BaseProps {
  label: ReactNode
  value: ReactNode
  index: number
  valueClassName?: string
}

type ContactCardProps = BaseProps & ({ href: string; onClick?: never } | { onClick: () => void; href?: never })

/** Outlined contact tile, rendered as a link or a button depending on its action. */
export function ContactCard({ label, value, index, valueClassName = 'text-[22px]', href, onClick }: ContactCardProps) {
  const content = (
    <>
      <Eyebrow tone="mutedDark" className="tracking-[0.08em]">
        {label}
      </Eyebrow>
      <span className={valueClassName}>{value}</span>
    </>
  )

  return href ? (
    <Reveal as="a" href={href} index={index} className={card}>
      {content}
    </Reveal>
  ) : (
    <Reveal as="button" type="button" onClick={onClick} index={index} className={card}>
      {content}
    </Reveal>
  )
}

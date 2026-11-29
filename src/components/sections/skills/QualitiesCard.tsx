import { Eyebrow, Reveal } from '@/components/ui'
import { profile } from '@/data/profile'
import { qualities } from '@/data/skills'
import { cn } from '@/lib/cn'
import type { Quality } from '@/types/content'

const tones: Record<Quality['tone'], string> = {
  accent: 'bg-accent text-white',
  cream: 'bg-cream text-ink',
  pale: 'bg-accent-pale text-ink',
  peach: 'bg-peach text-ink',
}

export function QualitiesCard({ index, className }: { index: number; className?: string }) {
  return (
    <Reveal
      as="article"
      index={index}
      className={cn('flex flex-col gap-[22px] overflow-hidden rounded-[22px] bg-ink p-[clamp(22px,3vw,32px)] text-cream', className)}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="m-0 font-serif text-[clamp(30px,3.4vw,42px)] leading-none font-normal">
          Et au <em className="text-accent-soft">quotidien</em>…
        </h3>
        <Eyebrow tone="mutedDark" className="text-[11px] tracking-[0.08em]">
          Mes qualités
        </Eyebrow>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-x-2.5 gap-y-3 px-0 py-1.5">
        {qualities.map(({ label, tone, rotation }) => (
          <li
            key={label}
            style={{ rotate: `${rotation}deg` }}
            className={cn(
              'rounded-full px-5 py-2.5 text-[17px] font-medium transition-[rotate,scale] duration-250 hover:scale-108 hover:rotate-0!',
              tones[tone],
            )}
          >
            {label}
          </li>
        ))}
      </ul>
      <p className="m-0 mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-body pt-4 text-[15px] text-muted-dark">
        <Eyebrow tone="mutedDark" className="text-[11px] tracking-[0.08em]">
          Centres d'intérêt
        </Eyebrow>
        <span className="text-cream">{profile.interests.join(' · ')}</span>
      </p>
    </Reveal>
  )
}

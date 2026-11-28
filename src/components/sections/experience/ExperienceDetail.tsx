import type { CSSProperties } from 'react'
import { ArrowList, Chip, IconButton, Panel } from '@/components/ui'
import type { Experience } from '@/types/content'

interface ExperienceDetailProps {
  id: string
  experience: Experience
  position: number
  total: number
  onPrev: () => void
  onNext: () => void
}

const stagger = (i: number): CSSProperties => ({ animationDelay: `${i * 55}ms` })
const animated = 'motion-safe:animate-slide-in'

export function ExperienceDetail({ id, experience, position, total, onPrev, onNext }: ExperienceDetailProps) {
  return (
    <Panel
      id={id}
      aria-live="polite"
      className="relative flex min-h-[340px] flex-col gap-6 p-[clamp(22px,4vw,36px)]"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 h-[3px] bg-accent transition-[width] duration-500 ease-smooth"
        style={{ width: `${(position / total) * 100}%` }}
      />
      {/* key forces a remount so the entrance animation replays on change */}
      <div key={experience.period} className="flex flex-1 flex-col gap-6">
        <div className={`${animated} flex items-center justify-between gap-3 font-mono text-xs text-muted`} style={stagger(0)}>
          <span>{experience.period}</span>
          <span>
            {String(position).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <div className={`${animated} flex flex-col gap-1.5`} style={stagger(1)}>
          <h3 className="m-0 font-serif text-[clamp(34px,4vw,48px)] leading-none font-normal tracking-[-0.01em]">
            {experience.role}
          </h3>
          <span className="text-[17px] font-medium text-accent-strong">{experience.place}</span>
        </div>
        <p className={`${animated} m-0 text-[17px] leading-[1.55] text-pretty text-body`} style={stagger(2)}>
          {experience.summary}
        </p>
        <div className={animated} style={stagger(3)}>
          <ArrowList items={experience.bullets} />
        </div>
        <div className={`${animated} mt-auto flex flex-wrap gap-2`} style={stagger(4)}>
          {experience.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <IconButton label="Expérience précédente" onClick={onPrev}>
          ←
        </IconButton>
        <IconButton label="Expérience suivante" onClick={onNext}>
          →
        </IconButton>
      </div>
    </Panel>
  )
}

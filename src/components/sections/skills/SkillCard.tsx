import { Chip, Reveal } from '@/components/ui'
import { cn } from '@/lib/cn'
import type { Skill } from '@/types/content'

interface SkillCardProps {
  skill: Skill
  index: number
  featured?: boolean
  className?: string
}

export function SkillCard({ skill, index, featured = false, className }: SkillCardProps) {
  return (
    <Reveal
      as="article"
      index={index}
      className={cn(
        'flex min-h-[200px] flex-col gap-3.5 rounded-[22px] border p-[clamp(22px,3vw,32px)] backdrop-blur-sm',
        'transition-[transform,box-shadow] duration-300 ease-smooth hover:-translate-y-1.5 hover:-rotate-[0.6deg] hover:shadow-lift',
        featured ? 'border-accent bg-accent text-white' : 'border-ink/10 bg-white/72 text-ink',
        className,
      )}
    >
      <span aria-hidden="true" className={cn('leading-none', featured ? 'text-[40px] text-white' : 'text-[22px] text-accent')}>
        ✦
      </span>
      <h3
        className={cn(
          'm-0 font-serif leading-[0.95] font-normal tracking-[-0.02em]',
          featured ? 'text-[clamp(44px,6vw,80px)]' : 'text-[clamp(28px,2.6vw,34px)]',
        )}
      >
        {skill.title}
      </h3>
      <p className={cn('m-0 max-w-[36ch] leading-normal text-pretty opacity-85', featured ? 'text-[19px]' : 'text-[15px]')}>
        {skill.description}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-1.5">
        <span className="mr-1 font-mono text-[11px] tracking-[0.08em] uppercase opacity-70">Pratiqué chez</span>
        {skill.practicedAt.map((place) => (
          <Chip key={place} size="sm" tone={featured ? 'onAccent' : 'subtle'}>
            {place}
          </Chip>
        ))}
      </div>
    </Reveal>
  )
}

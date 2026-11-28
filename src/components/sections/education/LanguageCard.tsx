import { Reveal } from '@/components/ui'
import type { Language } from '@/types/content'

export function LanguageCard({ language, index }: { language: Language; index: number }) {
  const { name, code, greeting, level, label, percent } = language
  return (
    <Reveal
      as="article"
      index={index}
      className="group flex flex-col gap-3.5 rounded-[18px] border border-ink/10 bg-white/70 px-7 py-6 backdrop-blur-sm"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="m-0 font-serif text-[34px] leading-none font-normal">{name}</h3>
        <span lang={code} className="font-mono text-xs text-muted">
          {greeting}
        </span>
      </div>
      <div className="flex justify-between gap-3 text-[15px] text-body">
        <span>{level}</span>
        <span>{label}</span>
      </div>
      <div
        role="meter"
        aria-label={`Niveau en ${name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        className="h-1.5 overflow-hidden rounded-[3px] bg-accent-track"
      >
        <div
          className="h-full origin-left scale-x-0 bg-accent transition-transform delay-300 duration-[1200ms] ease-smooth group-data-[visible=true]:scale-x-100"
          style={{ width: `${percent}%` }}
        />
      </div>
    </Reveal>
  )
}

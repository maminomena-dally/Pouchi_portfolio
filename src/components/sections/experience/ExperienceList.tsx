import { Reveal } from '@/components/ui'
import type { Experience } from '@/types/content'
import { cn } from '@/lib/cn'

interface ExperienceListProps {
  items: readonly Experience[]
  selected: number
  onSelect: (index: number) => void
  controls: string
}

export function ExperienceList({ items, selected, onSelect, controls }: ExperienceListProps) {
  return (
    <ol className="m-0 flex list-none flex-col border-t border-ink p-0">
      {items.map((exp, i) => {
        const current = i === selected
        return (
          <Reveal as="li" key={exp.period} index={i}>
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-pressed={current}
              aria-controls={controls}
              className={cn(
                'grid w-full cursor-pointer grid-cols-[minmax(80px,96px)_minmax(0,1fr)_20px] items-center gap-3.5 border-b border-line px-2 py-[22px] text-left transition-colors duration-150',
                current ? 'bg-ink text-cream' : 'text-ink hover:bg-ink/5',
              )}
            >
              <span className="font-mono text-[13px]">{exp.period}</span>
              <span className="flex flex-col gap-0.5">
                <span className="text-[19px] font-medium">{exp.role}</span>
                <span className="text-sm opacity-75">{exp.place}</span>
              </span>
              <span aria-hidden="true" className="text-lg">
                {current ? '→' : '+'}
              </span>
            </button>
          </Reveal>
        )
      })}
    </ol>
  )
}

import { Reveal } from '@/components/ui'
import { education } from '@/data/education'

export function EducationList() {
  return (
    <ol className="m-0 flex list-none flex-col border-t border-ink p-0">
      {education.map(({ years, title, school, detail }, i) => (
        <Reveal
          as="li"
          key={title}
          index={i}
          className="grid grid-cols-[minmax(84px,110px)_minmax(0,1fr)] gap-4 border-b border-line py-[22px]"
        >
          <span className="pt-1 font-mono text-[13px] text-muted">{years}</span>
          <div className="flex flex-col gap-1">
            <span className="text-xl font-medium">{title}</span>
            <span className="text-[15px] text-muted">{school}</span>
            {detail && <span className="text-sm text-muted/80 italic">{detail}</span>}
          </div>
        </Reveal>
      ))}
    </ol>
  )
}

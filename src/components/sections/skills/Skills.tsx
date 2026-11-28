import { Container, Reveal, SectionHeading } from '@/components/ui'
import { SECTION_IDS } from '@/data/navigation'
import { skills } from '@/data/skills'
import { QualitiesCard } from './QualitiesCard'
import { SkillCard } from './SkillCard'

/** Bento placement: first card is featured, last one fills the row on 2-column screens. */
function placement(index: number, count: number): string | undefined {
  if (index === 0) return 'sm:col-span-2 lg:row-span-2'
  if (index === count - 1) return 'sm:col-span-2 lg:col-span-1'
  return undefined
}

export function Skills() {
  return (
    <section
      id={SECTION_IDS.skills}
      aria-labelledby="skills-title"
      className="border-y border-ink/8 bg-paper-alt py-[clamp(72px,10vw,112px)]"
    >
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            id="skills-title"
            eyebrow="Savoir-faire"
            title={
              <>
                Ce que j'apporte
                <br />à votre <em>équipe</em>.
              </>
            }
          />
        </Reveal>
        <div className="grid grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, i) => (
            <SkillCard
              key={skill.title}
              skill={skill}
              index={i}
              featured={i === 0}
              className={placement(i, skills.length)}
            />
          ))}
          <QualitiesCard index={skills.length} className="sm:col-span-2 lg:col-span-3" />
        </div>
      </Container>
    </section>
  )
}

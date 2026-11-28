import { Container, Reveal, SectionHeading } from '@/components/ui'
import { experiences } from '@/data/experiences'
import { SECTION_IDS } from '@/data/navigation'
import { useCyclicIndex } from '@/hooks/useCyclicIndex'
import { useKeyDown } from '@/hooks/useKeyDown'
import { ExperienceDetail } from './ExperienceDetail'
import { ExperienceList } from './ExperienceList'

const DETAIL_ID = 'experience-detail'

export function Experience() {
  const { index, setIndex, next, prev } = useCyclicIndex(experiences.length)
  useKeyDown({ ArrowRight: next, ArrowLeft: prev })
  const current = experiences[index]

  return (
    <section id={SECTION_IDS.experience} aria-labelledby="experience-title" className="py-[clamp(72px,10vw,112px)]">
      <Container className="flex flex-col gap-12">
        <Reveal>
          <SectionHeading
            id="experience-title"
            eyebrow="Parcours"
            title={
              <>
                Du comptoir
                <br />à la <em>gérance</em>.
              </>
            }
            aside={
              <>
                <span className="nav:hidden">Touchez une étape pour voir le détail.</span>
                <span className="hidden nav:inline">
                  Sélectionnez une étape pour voir le détail. Utilisez aussi les flèches ← → du clavier.
                </span>
              </>
            }
          />
        </Reveal>

        <div className="grid items-start gap-6 md:grid-cols-2">
          <ExperienceList items={experiences} selected={index} onSelect={setIndex} controls={DETAIL_ID} />
          {current && (
            <Reveal className="md:sticky md:top-24">
              <ExperienceDetail
                id={DETAIL_ID}
                experience={current}
                position={index + 1}
                total={experiences.length}
                onPrev={prev}
                onNext={next}
              />
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  )
}

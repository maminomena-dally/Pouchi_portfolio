import { Container, SectionHeading } from '@/components/ui'
import { languages } from '@/data/education'
import { SECTION_IDS } from '@/data/navigation'
import { EducationList } from './EducationList'
import { LanguageCard } from './LanguageCard'

export function Education() {
  return (
    <section id={SECTION_IDS.education} aria-labelledby="education-title" className="py-[clamp(72px,10vw,112px)]">
      <Container className="grid gap-14 md:grid-cols-2">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="education-title"
            eyebrow="Formation"
            title={
              <>
                Les <em>bases</em>.
              </>
            }
          />
          <EducationList />
        </div>
        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Langues"
            title={
              <>
                Je vous <em>réponds</em>.
              </>
            }
          />
          <div className="flex flex-col gap-4">
            {languages.map((language, i) => (
              <LanguageCard key={language.name} language={language} index={i} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

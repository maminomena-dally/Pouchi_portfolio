import { CvLink } from '@/components/common/CvLink'
import { Container, Reveal, SectionHeading } from '@/components/ui'
import { SECTION_IDS } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { tel } from '@/lib/mailto'
import { ContactCard } from './ContactCard'

export function Contact() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <section id={SECTION_IDS.contact} aria-labelledby="contact-title" className="bg-ink text-cream">
      <Container className="flex flex-col gap-16 pt-[clamp(72px,10vw,112px)] pb-12">
        <Reveal>
          <SectionHeading
            id="contact-title"
            size="xl"
            eyebrow="Contact"
            eyebrowTone="soft"
            title={
              <>
                Prête à commencer
                <br />
                <em className="text-accent-soft">dès demain.</em>
              </>
            }
          />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
          <ContactCard
            index={0}
            onClick={() => void copy(profile.email)}
            label={
              <>
                E-mail · <span aria-live="polite">{copied ? 'copié ✓' : 'cliquer pour copier'}</span>
              </>
            }
            value={profile.email}
            valueClassName="text-lg leading-[1.35] break-all"
          />
          {profile.phones.map((phone, i) => (
            <ContactCard
              key={phone.international}
              index={i + 1}
              href={tel(phone.international)}
              label="Téléphone · appeler"
              value={phone.display}
            />
          ))}
        </div>

        <footer className="flex flex-wrap items-end justify-between gap-6 border-t border-line-dark pt-8">
          <address className="flex flex-col gap-1.5 text-[15px] text-muted-dark not-italic">
            <span className="text-cream">{profile.fullName}</span>
            <span>{profile.address}</span>
            <span>{profile.mobility}</span>
          </address>
          <CvLink size="lg" />
        </footer>
      </Container>
    </section>
  )
}

import { CvLink } from '@/components/common/CvLink'
import { ButtonLink, Reveal, StatusDot } from '@/components/ui'
import { SECTION_IDS } from '@/data/navigation'
import { profile } from '@/data/profile'
import { mailto } from '@/lib/mailto'
import { sectionLinkProps } from '@/lib/scroll'
import { Polaroid } from './Polaroid'
import { Receipt } from './Receipt'

const badge = 'rounded-full px-3 py-1.5'

export function Hero() {
  return (
    <section
      id={SECTION_IDS.profile}
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 pt-[clamp(40px,7vw,72px)] pb-[clamp(64px,9vw,96px)] lg:grid-cols-2"
    >
      <div className="flex flex-col gap-7">
        <Reveal index={0} className="flex flex-wrap gap-2 font-mono text-xs tracking-[0.08em] uppercase">
          <span className={`${badge} flex items-center gap-2 border border-ink`}>
            <StatusDot pulse />
            {profile.availability}
          </span>
          <span className={`${badge} bg-ink text-white`}>{profile.contractTypes}</span>
          <span className={`${badge} border border-line text-muted`}>{profile.city}</span>
        </Reveal>

        <Reveal
          as="h1"
          index={1}
          id="hero-title"
          className="m-0 font-serif text-[clamp(56px,9vw,124px)] leading-[0.88] font-normal tracking-[-0.03em] break-words"
        >
          {profile.firstName}
          <br />
          <em className="text-accent">{profile.middleName}</em>
        </Reveal>

        <Reveal as="p" index={2} className="m-0 max-w-[30ch] text-[clamp(19px,2vw,23px)] leading-[1.45] text-pretty text-body">
          {profile.tagline}
        </Reveal>

        <Reveal index={3} className="flex flex-wrap gap-3">
          <ButtonLink {...sectionLinkProps(SECTION_IDS.experience)}>Voir mon parcours ↓</ButtonLink>
          <CvLink variant="dark">Télécharger le CV</CvLink>
          <ButtonLink href={mailto(profile.email)} variant="outline">
            Écrire un e-mail
          </ButtonLink>
        </Reveal>
      </div>

      <Reveal index={4} className="relative flex min-h-[clamp(380px,50vw,460px)] items-start justify-center">
        <Polaroid />
        <Receipt />
      </Reveal>
    </section>
  )
}

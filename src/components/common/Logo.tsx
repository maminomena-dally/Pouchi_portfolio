import { SECTION_IDS } from '@/data/navigation'
import { profile } from '@/data/profile'
import { sectionLinkProps } from '@/lib/scroll'

export function Logo() {
  return (
    <a
      {...sectionLinkProps(SECTION_IDS.profile)}
      aria-label={`${profile.nickname} — retour en haut`}
      className="shrink-0 font-serif text-[26px] leading-none tracking-[-0.01em] hover:text-ink"
    >
      {profile.nickname}
      <span className="text-accent">.</span>
    </a>
  )
}

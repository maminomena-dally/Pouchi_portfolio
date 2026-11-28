import type { CSSProperties } from 'react'
import { CvLink } from '@/components/common/CvLink'
import { ButtonLink, Eyebrow, StatusDot } from '@/components/ui'
import { sections } from '@/data/navigation'
import { profile } from '@/data/profile'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { cn } from '@/lib/cn'
import { mailto, tel } from '@/lib/mailto'
import { sectionLinkProps } from '@/lib/scroll'

interface MobileMenuProps {
  id: string
  active: string
  onClose: () => void
}

const itemDelay = (i: number): CSSProperties => ({ animationDelay: `${180 + i * 50}ms` })
const item = 'motion-safe:animate-rise-in'

/** Full-screen navigation overlay for small screens. */
export function MobileMenu({ id, active, onClose }: MobileMenuProps) {
  useBodyScrollLock(true)
  const [primaryPhone] = profile.phones

  return (
    <div
      id={id}
      className="fixed inset-0 z-[19] flex flex-col gap-7 overflow-y-auto bg-paper px-6 pt-24 pb-7 motion-safe:animate-menu-open nav:hidden"
    >
      <Eyebrow tone="muted">Navigation</Eyebrow>
      <nav aria-label="Navigation mobile" className="flex flex-col">
        {sections.map(({ id: sectionId, label }, i) => {
          const current = sectionId === active
          return (
            <a
              key={sectionId}
              {...sectionLinkProps(sectionId, onClose)}
              aria-current={current ? 'location' : undefined}
              style={itemDelay(i)}
              className={cn(
                item,
                'flex min-h-11 items-center justify-between gap-4 border-b border-ink/10 py-3.5 font-serif text-[clamp(36px,10vw,48px)] leading-none',
                current ? 'text-accent-strong italic' : 'text-ink',
              )}
            >
              <span>{label}</span>
              <span aria-hidden="true" className={cn('size-2.5 rounded-full', current && 'bg-accent')} />
            </a>
          )
        })}
      </nav>

      <div className={cn(item, 'mt-auto grid grid-cols-2 gap-2.5')} style={itemDelay(sections.length)}>
        {primaryPhone && (
          <ButtonLink href={tel(primaryPhone.international)} variant="outline" size="block" lift={false}>
            Appeler
          </ButtonLink>
        )}
        <ButtonLink href={mailto(profile.email)} variant="outline" size="block" lift={false}>
          E-mail
        </ButtonLink>
        <CvLink size="block" lift={false} className="col-span-2 min-h-14 text-base" />
      </div>

      <span className={cn(item, 'flex items-center gap-2 text-sm text-muted')} style={itemDelay(sections.length + 1)}>
        <StatusDot />
        Disponible · {profile.contractTypes}
      </span>
    </div>
  )
}

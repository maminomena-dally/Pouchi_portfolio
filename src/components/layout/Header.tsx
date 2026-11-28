import { useState } from 'react'
import { CvLink } from '@/components/common/CvLink'
import { Logo } from '@/components/common/Logo'
import { ButtonLink, StatusDot } from '@/components/ui'
import { SECTION_IDS, sectionIds } from '@/data/navigation'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useKeyDown } from '@/hooks/useKeyDown'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { sectionLinkProps } from '@/lib/scroll'
import { DesktopNav } from './DesktopNav'
import { MenuToggle } from './MenuToggle'
import { MobileMenu } from './MobileMenu'
import { ScrollProgress } from './ScrollProgress'

const MENU_ID = 'mobile-menu'
const DESKTOP_QUERY = '(min-width: 51.25rem)'

export function Header() {
  const active = useActiveSection(sectionIds)
  const isDesktop = useMediaQuery(DESKTOP_QUERY, true)
  const [menuOpen, setMenuOpen] = useState(false)
  const showMenu = menuOpen && !isDesktop

  useKeyDown({ Escape: () => setMenuOpen(false) }, showMenu)

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-ink/8 bg-paper/88 backdrop-blur-[14px] backdrop-saturate-[1.3]">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-6 px-6">
          <Logo />
          <DesktopNav active={active} />
          <div className="ml-auto flex shrink-0 gap-2">
            <CvLink variant="outline" size="sm" className="hover:text-ink">
              ↓ CV
            </CvLink>
            <ButtonLink
              {...sectionLinkProps(SECTION_IDS.contact)}
              variant="dark"
              size="sm"
              className="hidden nav:inline-flex"
            >
              <StatusDot className="size-2 bg-[oklch(0.72_0.17_145)]" />
              Me contacter
            </ButtonLink>
            <MenuToggle open={showMenu} onToggle={() => setMenuOpen((o) => !o)} controls={MENU_ID} />
          </div>
        </div>
        <ScrollProgress />
      </header>
      {showMenu && <MobileMenu id={MENU_ID} active={active} onClose={() => setMenuOpen(false)} />}
    </>
  )
}

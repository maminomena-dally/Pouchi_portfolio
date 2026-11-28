import { sections } from '@/data/navigation'
import { cn } from '@/lib/cn'
import { sectionLinkProps } from '@/lib/scroll'

interface DesktopNavProps {
  active: string
}

export function DesktopNav({ active }: DesktopNavProps) {
  return (
    <nav aria-label="Navigation principale" className="hidden min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] nav:flex">
      {sections.map(({ id, label }) => {
        const current = id === active
        return (
          <a
            key={id}
            {...sectionLinkProps(id)}
            aria-current={current ? 'location' : undefined}
            className={cn(
              'rounded-full px-3 py-2 text-sm whitespace-nowrap transition-colors duration-200',
              current ? 'bg-ink text-cream hover:text-cream' : 'text-body',
            )}
          >
            {label}
          </a>
        )
      })}
    </nav>
  )
}

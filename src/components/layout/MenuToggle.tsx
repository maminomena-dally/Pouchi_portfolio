import { cn } from '@/lib/cn'

interface MenuToggleProps {
  open: boolean
  onToggle: () => void
  controls: string
}

/** Animated burger button (two bars that cross when open). */
export function MenuToggle({ open, onToggle, controls }: MenuToggleProps) {
  const bar = 'block h-0.5 w-[18px] rounded-sm bg-cream transition-transform duration-250'
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
      aria-expanded={open}
      aria-controls={controls}
      className="flex size-11 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full bg-ink nav:hidden"
    >
      <span className={cn(bar, open && 'translate-y-[3.5px] rotate-45')} />
      <span className={cn(bar, open && '-translate-y-[3.5px] -rotate-45')} />
    </button>
  )
}

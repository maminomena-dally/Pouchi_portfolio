import { cn } from '@/lib/cn'

interface SegmentedControlProps<T extends string> {
  label: string
  options: ReadonlyArray<{ value: T; label: string }>
  value: T
  onChange: (value: T) => void
  className?: string
}

/** Accessible pill toggle group (radio semantics). */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn(
        'flex max-w-full flex-wrap gap-2 self-start rounded-full border border-ink/10 bg-white/60 p-1.5 backdrop-blur-sm',
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              'cursor-pointer rounded-full px-6 py-3 text-base font-medium transition-colors duration-200',
              selected ? 'bg-ink text-white' : 'text-ink hover:bg-ink/5',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

import { extendTailwindMerge } from 'tailwind-merge'

/** tailwind-merge aware of the custom `nav` breakpoint and design tokens. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: { breakpoint: ['nav'] },
  },
})

/** Joins class names; later Tailwind utilities override conflicting earlier ones. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(' '))
}

/** Builds a safely encoded mailto: link. */
export function mailto(email: string, subject?: string): string {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : ''
  return `mailto:${email}${query}`
}

/** Builds a tel: link from an international number. */
export function tel(international: string): string {
  return `tel:${international.replace(/[^\d+]/g, '')}`
}

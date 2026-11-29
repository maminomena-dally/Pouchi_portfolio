import type { Profile } from '@/types/content'

export const profile = {
  firstName: 'Sitrakiniaina',
  middleName: 'Angeline',
  fullName: 'Raharimalala Sitrakiniaina Angeline',
  nickname: 'Sitraka',
  age: 28,
  title: 'Vendeuse – Caissière',
  tagline:
    "Vendeuse et caissière. Quatre ans à tenir des commerces entre Fianarantsoa et Ambalavao — vendre, conseiller, encaisser et gérer les stocks.",
  email: 'raharimalala.sitraka.angeline@gmail.com',
  phones: [{ display: '034 74 577 80', international: '+261347457780' }],
  address: 'Fianarantsoa — Madagascar',
  city: 'Fianarantsoa, Madagascar',
  mobility: 'Disponible pour des déplacements fréquents',
  interests: ['Chant', 'Jeux vidéo'],
  availability: 'Disponible immédiatement',
  contractTypes: 'CDI · CDD · Freelance',
  cv: {
    href: `${import.meta.env.BASE_URL}cv/CV_Sitraka_Raharimalala.docx`,
    fileName: 'CV_Sitraka_Raharimalala.docx',
  },
} as const satisfies Profile

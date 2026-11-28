import type { Profile } from '@/types/content'

export const profile = {
  firstName: 'Sitrakiniaina',
  middleName: 'Angeline',
  fullName: 'Raharimalala Sitrakiniaina Angeline',
  nickname: 'Sitraka',
  age: 28,
  tagline:
    'Vendeuse, caissière et technicienne informatique. Quatre ans derrière le comptoir des magasins tech de Fianarantsoa — à vendre, conseiller et réparer.',
  email: 'raharimalalasitraka1234@gmail.com',
  phones: [
    { display: '034 86 972 60', international: '+261348697260' },
    { display: '033 34 756 07', international: '+261333475607' },
  ],
  address: 'Ambodirano, 301 Fianarantsoa — Madagascar',
  city: 'Fianarantsoa, Madagascar',
  mobility: 'Mobile, apte aux déplacements fréquents',
  availability: 'Disponible immédiatement',
  contractTypes: 'CDI · CDD · Freelance',
  cv: {
    href: '/cv/CV_Sitraka_Raharimalala.docx',
    fileName: 'CV_Sitraka_Raharimalala.docx',
  },
} as const satisfies Profile

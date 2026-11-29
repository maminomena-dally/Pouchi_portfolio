import type { Education, Language } from '@/types/content'

export const education: readonly Education[] = [
  { years: '2021', title: 'Diplôme en Informatique', school: 'MADVISION, Fianarantsoa' },
  {
    years: '2020 — 2021',
    title: 'Formation Barmaid',
    school: 'La Rizière, Fianarantsoa',
    detail: 'Service et relation clientèle, avec pratique sur le terrain',
  },
  { years: '2019 — 2020', title: '2ᵉ année en Gestion', school: 'DEGS, Fianarantsoa' },
  { years: '2016 — 2017', title: 'Baccalauréat série A1', school: 'Ambalavao' },
]

export const languages: readonly Language[] = [
  { name: 'Malagasy', code: 'mg', greeting: '« Manao ahoana »', level: 'Langue maternelle', label: 'Natif', percent: 100 },
  { name: 'Français', code: 'fr', greeting: '« Bonjour »', level: 'Lu, écrit et parlé', label: 'Courant', percent: 80 },
]

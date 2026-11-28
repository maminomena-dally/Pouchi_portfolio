import type { Section } from '@/types/content'

export const SECTION_IDS = {
  profile: 'profil',
  experience: 'parcours',
  skills: 'savoir-faire',
  education: 'formation',
  contracts: 'collaborer',
  contact: 'contact',
} as const

export const sections: readonly Section[] = [
  { id: SECTION_IDS.profile, label: 'Profil' },
  { id: SECTION_IDS.experience, label: 'Parcours' },
  { id: SECTION_IDS.skills, label: 'Savoir-faire' },
  { id: SECTION_IDS.education, label: 'Formation' },
  { id: SECTION_IDS.contracts, label: 'Collaborer' },
  { id: SECTION_IDS.contact, label: 'Contact' },
]

export const sectionIds = sections.map((s) => s.id)

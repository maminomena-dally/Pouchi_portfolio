export interface Section {
  id: string
  label: string
}

export interface Phone {
  display: string
  international: string
}

export interface Profile {
  firstName: string
  middleName: string
  fullName: string
  nickname: string
  age: number
  title: string
  tagline: string
  email: string
  phones: readonly Phone[]
  address: string
  city: string
  mobility: string
  interests: readonly string[]
  availability: string
  contractTypes: string
  cv: { href: string; fileName: string }
}

export interface ReceiptLine {
  label: string
  value: string
}

export interface Experience {
  period: string
  role: string
  place: string
  summary: string
  bullets: readonly string[]
  tags: readonly string[]
}

export interface Skill {
  title: string
  description: string
  practicedAt: readonly string[]
}

export interface Quality {
  label: string
  /** Visual style of the sticker. */
  tone: 'accent' | 'cream' | 'pale' | 'peach'
  rotation: number
}

export interface Education {
  years: string
  title: string
  school: string
  /** Optional precision shown under the school. */
  detail?: string
}

export interface Language {
  name: string
  /** BCP 47 code, used for the greeting's lang attribute. */
  code: string
  greeting: string
  level: string
  label: string
  /** Proficiency between 0 and 100. */
  percent: number
}

export type ContractKey = 'cdi' | 'cdd' | 'freelance'

export interface Contract {
  key: ContractKey
  label: string
  title: string
  pitch: string
  highlight: string
  cta: string
  subject: string
  listTitle: string
  items: readonly string[]
}

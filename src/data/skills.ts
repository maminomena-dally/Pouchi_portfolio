import type { Quality, Skill } from '@/types/content'

export const skills: readonly Skill[] = [
  {
    title: 'Vente & conseil',
    description: 'Comprendre le besoin avant de proposer : le bon produit, au bon prix, sans forcer la main.',
    practicedAt: ['Computer Store', 'PC Galaxy'],
  },
  {
    title: 'Encaissement',
    description: 'Caisse, transactions et clôture tenues avec exactitude et confidentialité.',
    practicedAt: ['Point cash', 'PC Galaxy'],
  },
  {
    title: 'Gestion de stock',
    description: 'Entrées, sorties et inventaires suivis via logiciel de gestion.',
    practicedAt: ['PC Galaxy'],
  },
  {
    title: 'Service après-vente',
    description: 'Retours et réclamations suivis pour fidéliser la clientèle.',
    practicedAt: ['PC Galaxy'],
  },
  {
    title: 'Assistance technique',
    description: 'Diagnostic de base sur PC, téléphones et imprimantes.',
    practicedAt: ['Computer Store', 'PC Galaxy'],
  },
  {
    title: 'Outils bureautiques',
    description: "À l'aise avec les logiciels de gestion et la suite bureautique.",
    practicedAt: ['MADVISION'],
  },
]

export const qualities: readonly Quality[] = [
  { label: 'Sociable', tone: 'accent', rotation: -4 },
  { label: 'Sérieuse', tone: 'cream', rotation: 3 },
  { label: 'Intègre', tone: 'pale', rotation: -2 },
  { label: 'Flexible', tone: 'cream', rotation: 5 },
  { label: 'Ponctuelle', tone: 'peach', rotation: -3 },
  { label: "Esprit d'équipe", tone: 'accent', rotation: 2 },
  { label: 'Mobile', tone: 'cream', rotation: -5 },
]

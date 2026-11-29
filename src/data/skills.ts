import type { Quality, Skill } from '@/types/content'

export const skills: readonly Skill[] = [
  {
    title: 'Vente & conseil',
    description: 'Comprendre le besoin avant de proposer : le bon produit, au bon prix, sans forcer la main.',
    practicedAt: ['PC Galaxy', 'Mon épicerie'],
  },
  {
    title: 'Encaissement',
    description: 'Caisse, transactions et clôture tenues avec exactitude et confidentialité.',
    practicedAt: ['Point cash', 'PC Galaxy', 'Mon épicerie'],
  },
  {
    title: 'Gestion de stock',
    description: 'Approvisionnement, entrées, sorties et inventaires suivis via logiciel de gestion.',
    practicedAt: ['PC Galaxy', 'Mon épicerie'],
  },
  {
    title: 'Relation client',
    description: "Accueil, écoute et service : appris derrière le bar, pratiqué chaque jour au comptoir.",
    practicedAt: ['La Rizière', 'Point cash'],
  },
  {
    title: 'Assistance & SAV',
    description: 'Diagnostic de base sur PC, téléphones et imprimantes, suivi des retours et réclamations.',
    practicedAt: ['PC Galaxy'],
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

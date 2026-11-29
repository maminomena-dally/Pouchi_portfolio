import type { Experience } from '@/types/content'

export const experiences: readonly Experience[] = [
  {
    period: '2024 — 2025',
    role: 'Gérante',
    place: 'PC Galaxy, Fianarantsoa',
    summary:
      "Responsable du magasin au quotidien : de la vente-conseil au stock, jusqu'au suivi des clients après l'achat.",
    bullets: [
      'Vente et conseil : PC, téléphones, imprimantes, accessoires',
      'Gestion des stocks et des ventes via logiciel de gestion',
      'Assistance technique et service après-vente',
    ],
    tags: ['Vente', 'Logiciel de gestion', 'SAV'],
  },
  {
    period: '2022 — 2024',
    role: "Gérante d'épicerie",
    place: 'Ma propre épicerie, Ambalavao',
    summary:
      "J'ai créé et tenu mon propre commerce : de l'approvisionnement à la vente, chaque décision passait par moi.",
    bullets: ['Approvisionnement et gestion des stocks', 'Vente et service aux clients'],
    tags: ['Entrepreneuriat', 'Approvisionnement', 'Vente'],
  },
  {
    period: '2021 — 2022',
    role: 'Gérante de point cash',
    place: 'Ambalavao',
    summary: "Gestion autonome d'un point de transactions : rigueur, confiance et contact client permanent.",
    bullets: ['Accueil des clients et encaissements', 'Gestion et suivi des transactions'],
    tags: ['Encaissement', 'Rigueur', 'Accueil'],
  },
]

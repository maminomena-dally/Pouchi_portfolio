import type { Experience } from '@/types/content'

export const experiences: readonly Experience[] = [
  {
    period: '2024 — 2025',
    role: 'Gérante',
    place: 'PC Galaxy, Fianarantsoa',
    summary:
      "Responsable du magasin au quotidien : du stock à la caisse, jusqu'au suivi des clients après l'achat.",
    bullets: ['Gestion des stocks et des ventes via logiciel de gestion', 'Assistance technique et service après-vente'],
    tags: ['Gestion', 'Logiciel de caisse', 'SAV'],
  },
  {
    period: '2022 — 2024',
    role: 'Commerciale & Technicienne',
    place: 'Computer Store, Fianarantsoa',
    summary:
      'Conseil et vente sur toute la gamme du magasin, avec la compétence technique pour bien orienter chaque client.',
    bullets: [
      'Vente et conseil : PC, téléphones, imprimantes, accessoires',
      'Diagnostic et accompagnement technique des clients',
    ],
    tags: ['Vente', 'Conseil client', 'Informatique'],
  },
  {
    period: '2021 — 2022',
    role: 'Gérante de point cash',
    place: 'Ambalavao',
    summary: "Gestion autonome d'un point de transactions : rigueur, confiance et contact client permanent.",
    bullets: ['Accueil des clients et encaissements', 'Gestion et suivi des transactions'],
    tags: ['Encaissement', 'Rigueur', 'Accueil'],
  },
  {
    period: '2020 — 2021',
    role: 'Barmaid',
    place: 'La Rizière, Fianarantsoa',
    summary: "Première expérience du service : rapidité, sourire et sens de l'équipe dans un rythme soutenu.",
    bullets: ['Service et accueil de la clientèle', "Travail en équipe en période d'affluence"],
    tags: ['Service', 'Équipe'],
  },
]

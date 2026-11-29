import type { Contract } from '@/types/content'

export const contracts: readonly Contract[] = [
  {
    key: 'cdi',
    label: 'CDI',
    title: 'Un poste durable',
    pitch: "Je m'investis sur le long terme : faire grandir les ventes de votre magasin et fidéliser sa clientèle.",
    highlight: 'Expérience de gérance : autonome rapidement',
    cta: 'Proposer un CDI',
    subject: 'Proposition de CDI',
    listTitle: 'Postes visés',
    items: [
      'Vendeuse / conseillère de vente',
      'Caissière',
      'Responsable ou gérante de boutique',
      "Vendeuse en magasin d'informatique ou de téléphonie",
    ],
  },
  {
    key: 'cdd',
    label: 'CDD',
    title: 'Un renfort rapide',
    pitch: "Remplacement, pic d'activité ou ouverture de boutique : je suis opérationnelle tout de suite.",
    highlight: 'Disponible immédiatement, mobile',
    cta: 'Proposer un CDD',
    subject: 'Proposition de CDD',
    listTitle: 'Situations idéales',
    items: [
      'Remplacement (congé, absence)',
      'Fêtes de fin d’année, rentrée',
      'Ouverture d’un nouveau point de vente',
      'Inventaire et réorganisation',
    ],
  },
  {
    key: 'freelance',
    label: 'Freelance',
    title: 'Une mission ponctuelle',
    pitch: 'Des interventions ciblées, à la mission ou à la journée, sans engagement sur la durée.',
    highlight: 'Tarif à la mission, sur devis',
    cta: 'Demander un devis',
    subject: 'Demande de mission freelance',
    listTitle: 'Missions possibles',
    items: [
      'Animation commerciale et promotion en magasin',
      'Inventaire et mise en place du stock',
      'Assistance technique de base (PC, téléphones)',
      'Prise en main d’un logiciel de caisse',
    ],
  },
]

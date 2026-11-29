# Portfolio — Sitraka Angeline

Portfolio one-page de Raharimalala Sitrakiniaina Angeline, construit avec **React 19**, **TypeScript**, **Vite** et **Tailwind CSS v4**.

## Démarrer

```bash
npm install
npm run dev        # serveur de développement
npm run build      # vérification des types + build de production dans dist/
npm run preview    # sert le build de production
npm run lint       # oxlint
npm run typecheck  # tsc
```

## Architecture

```
src/
├── assets/images/        Portraits optimisés (WebP 320/640/960 + JPEG de secours)
├── components/
│   ├── ui/               Briques génériques sans contenu (Button, Chip, Panel, Reveal…)
│   ├── common/           Composants liés au profil réutilisés partout (CvLink, Logo)
│   ├── layout/           Header, navigation desktop, menu mobile, barre de progression
│   └── sections/         Une section de page par dossier (hero, experience, skills…)
├── data/                 Tout le contenu texte, typé — on modifie le site ici
├── hooks/                Logique réutilisable (scroll-spy, apparition au scroll, clavier…)
├── lib/                  Utilitaires purs (cn, scroll, liens mailto/tel)
├── styles/               Design tokens Tailwind (@theme), polices, animations
└── types/                Types du contenu
```

Principes :

- **Contenu séparé de la présentation** : modifier une expérience, une compétence ou un contrat se fait uniquement dans `src/data/`.
- **Pas de duplication** : chaque motif visuel (titre de section, bouton, puce, liste fléchée, carte…) est un composant de `components/ui`, et les couleurs, polices et animations sont des tokens dans `styles/index.css`.
- **Responsive par Tailwind** : breakpoints `sm`, `md`, `lg` et `nav` (820 px, bascule navigation desktop/mobile).
- **Accessibilité** : HTML sémantique, `aria-*`, focus visible, cibles tactiles de 44 px, respect de `prefers-reduced-motion`.

## Performance

- Polices auto-hébergées (sous-ensemble latin) via Fontsource : aucune requête tierce.
- Portrait recadré et compressé (3 Mo → 9–35 Ko) servi en `srcset` WebP.
- Un seul `IntersectionObserver` partagé pour les animations d'apparition ; la barre de progression écrit directement dans le DOM (pas de re-render au scroll).
- Animations en CSS pur.

## Sécurité

- `Content-Security-Policy` stricte injectée dans `index.html` au build (`vite.config.ts`) : aucun script ni style externe ou inline.
- `public/_headers` (Netlify / Cloudflare Pages) : HSTS, `X-Frame-Options`, `nosniff`, `Permissions-Policy`, cache immuable des assets. Adapter selon l'hébergeur.
- Liens `mailto:` / `tel:` encodés, aucun `dangerouslySetInnerHTML`.

## Déploiement

Le site est hébergé sur **Netlify**, relié au dépôt GitHub : chaque `git push` sur `main` déclenche un nouveau build et la mise en ligne automatique.
La configuration est dans [`netlify.toml`](netlify.toml) (commande de build, dossier `dist`, version de Node) et les en-têtes HTTP dans [`public/_headers`](public/_headers).

Mise en place (une seule fois) : *Netlify → Add new site → Import an existing project → GitHub → Pouchi_portfolio*. Les réglages sont lus depuis `netlify.toml`. Nom du site : `sitrakiniaina` (URL https://sitrakiniaina.netlify.app/, citée dans le CV).

Chaque pull request reçoit aussi une URL de prévisualisation (*Deploy Preview*).

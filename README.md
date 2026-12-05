# Mohamed Yassine Khlaf — Portfolio

[![CI](https://github.com/MEDyassKH3100/mohamed-yassine-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/MEDyassKH3100/mohamed-yassine-portfolio/actions/workflows/ci.yml)
![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178c6)
![Lighthouse](https://img.shields.io/badge/Lighthouse-A11y%20100%20%C2%B7%20SEO%20100%20%C2%B7%20BP%20100-0cce6b)

Portfolio de **Junior Full Stack Engineer** : une page React pré-rendue au build et une API serverless pour le formulaire de contact. Le projet est testé de bout en bout et déployé sur Vercel.

**🔗 Site : https://mohamed-yassine-portfolio.vercel.app** · [LinkedIn](https://www.linkedin.com/in/mohamed-yassine-khlaf-526ba725b/) · [CV (PDF)](<public/Mohamed Yassine Khlaf - CV.pdf>)

![Aperçu du portfolio](docs/screenshot.webp)

## Stack

| Couche | Technologies |
|---|---|
| Frontend | React 18, TypeScript (strict), Vite, Tailwind CSS, shadcn/ui, Framer Motion |
| Backend | Fonction serverless Vercel (`api/contact.ts`), Zod, EmailJS REST API |
| Rendu | Pré-rendu au build (SSG) + hydratation côté client |
| Qualité | Vitest, Testing Library, Playwright, ESLint, knip |
| CI/CD | GitHub Actions, Vercel |

## Architecture

```mermaid
flowchart LR
  subgraph Build["npm run build"]
    A[vite build<br/>bundle client] --> C[scripts/prerender.mjs]
    B[vite build --ssr<br/>entry-server.tsx] --> C
    C --> D[dist/index.html<br/>HTML pré-rendu]
  end
  D --> E[Navigateur<br/>hydrateRoot]
  E -- "POST /api/contact" --> F[api/contact.ts<br/>Zod · honeypot · rate limit]
  F -- "clé privée (serveur)" --> G[(EmailJS)]
```

### Choix techniques

- **Un schéma de validation partagé.** [`src/lib/contact-schema.ts`](src/lib/contact-schema.ts) est utilisé par le formulaire, pour afficher les erreurs tout de suite, et par l'API, qui fait foi. Les règles ne peuvent donc pas diverger.
- **Aucun secret dans le navigateur.** L'e-mail part du serveur avec la clé privée EmailJS. Les variables `EMAILJS_*` n'ont volontairement pas le préfixe `VITE_`, qui les intégrerait au JavaScript public.
- **Protection anti-spam progressive.** Validation stricte, honeypot (un bot reçoit un faux succès), puis limitation à 3 messages par IP toutes les 10 minutes.
- **Pré-rendu plutôt que migration vers un framework SSR.** Pour une seule page, un pré-rendu au build (environ 30 lignes, [`scripts/prerender.mjs`](scripts/prerender.mjs)) donne aux robots et aux aperçus de liens un vrai contenu, sans ajouter de serveur.
- **Le contenu est séparé de l'interface.** Projets, expériences et témoignages sont des données typées dans [`src/data/`](src/data/).
- **Accessibilité et mouvement.** Les animations respectent `prefers-reduced-motion`. L'effet machine à écrire réserve sa hauteur (pas de décalage de mise en page) et expose le texte complet aux lecteurs d'écran.

## Qualité, mesurée

| Indicateur | Résultat |
|---|---|
| Lighthouse mobile | Accessibilité **100** · SEO **100** · Bonnes pratiques **100** |
| Core Web Vitals (lab, CPU 4× + Fast 4G) | LCP **1,3 s** · CLS **0** |
| Tests | 27 tests unitaires et d'intégration · 4 scénarios e2e × 2 appareils |
| Couverture du parcours contact | 100 % des lignes |
| Bundle JS | ~135 kB gzip |

## Démarrer en local

Prérequis : Node.js 22.

```bash
npm ci
cp .env.example .env.local   # renseigner les clés EmailJS (voir ci-dessous)
npm run dev                  # http://localhost:8080 (sert aussi /api/contact)
```

### Variables d'environnement

| Variable | Rôle |
|---|---|
| `EMAILJS_SERVICE_ID` | Service EmailJS |
| `EMAILJS_TEMPLATE_ID` | Template du message |
| `EMAILJS_PUBLIC_KEY` | Clé publique du compte |
| `EMAILJS_PRIVATE_KEY` | Clé privée, **serveur uniquement** |

Dans EmailJS, Account → Security, activez « Allow EmailJS API for non-browser applications » et « Use Private Key ». En production, définissez ces variables dans Vercel → Settings → Environment Variables.

## Scripts

| Commande | Action |
|---|---|
| `npm run dev` | Serveur de dev (Vite + API) |
| `npm run build` | Build client + SSR + pré-rendu |
| `npm run preview` | Sert le build de production |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript strict |
| `npm test` / `npm run test:coverage` | Vitest (avec seuils de couverture) |
| `npm run test:e2e` | Playwright sur le build pré-rendu |

## Structure

```
api/                 Fonction serverless /api/contact (+ tests)
e2e/                 Tests Playwright
scripts/             Pré-rendu au build
src/
  components/        Sections de la page et composants UI
  data/              Contenu typé (projets, expériences, témoignages)
  hooks/             useContactForm, toasts
  lib/               Schéma de contact partagé, utilitaires
  entry-server.tsx   Rendu statique utilisé par le pré-rendu
  main.tsx           Hydratation côté client
```

## Contact

Le plus simple est le [formulaire du site](https://mohamed-yassine-portfolio.vercel.app/#contact), sinon [LinkedIn](https://www.linkedin.com/in/mohamed-yassine-khlaf-526ba725b/).

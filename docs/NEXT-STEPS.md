# 🚀 PROCHAINES ÉTAPES — VINEYARD CAMEROUN FRONTEND

## ✅ ÉTAT ACTUEL (TERMINÉ)

- ✅ Projet Next.js 16.2.6 initialisé
- ✅ React 19.2.4 installé
- ✅ TypeScript 5.x configuré
- ✅ Tailwind CSS 4.x installé
- ✅ ESLint configuré
- ✅ Documentation complète créée :
  - `README.md` — Vue d'ensemble
  - `SETUP.md` — Guide d'installation détaillé
  - `STACK-TECHNIQUE.md` — Stack complète
  - `DESIGN.md` — Charte graphique
  - `.env.example` — Variables d'environnement

---

## 📋 ÉTAPES SUIVANTES (PAR ORDRE DE PRIORITÉ)

### 🔴 PHASE 1 : CONFIGURATION DE BASE (1-2 jours)

#### 1.1 — Installer les dépendances principales

```bash
# UI & Composants
npm install @radix-ui/react-slot @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-select @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-avatar @radix-ui/react-label @radix-ui/react-separator

npm install class-variance-authority clsx tailwind-merge framer-motion lucide-react

# Formulaires & Validation
npm install react-hook-form @hookform/resolvers zod

# État & Data Fetching
npm install @tanstack/react-query @tanstack/react-query-devtools zustand axios

# Internationalisation
npm install next-intl

# Authentification
npm install next-auth@beta

# Utilitaires
npm install date-fns
```

#### 1.2 — Initialiser shadcn/ui

```bash
npx shadcn@latest init
```

Puis installer les composants de base :

```bash
npx shadcn@latest add button card input label select dialog dropdown-menu tabs toast toaster form avatar badge separator skeleton alert calendar popover sheet
```

#### 1.3 — Configurer Tailwind CSS

Mettre à jour `tailwind.config.ts` avec les couleurs Vineyard (voir `SETUP.md` section 5.1)

#### 1.4 — Configurer les fonts

Créer `app/fonts.ts` :

```typescript
import { Noto_Serif, Inter } from 'next/font/google';

export const notoSerif = Noto_Serif({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-noto-serif',
  display: 'swap',
});

export const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});
```

Mettre à jour `app/layout.tsx` :

```typescript
import { notoSerif, inter } from './fonts';

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${notoSerif.variable} ${inter.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
```

#### 1.5 — Créer les variables d'environnement

```bash
cp .env.example .env.local
```

Remplir au minimum :
- `NEXT_PUBLIC_API_URL=http://localhost:3001`
- `NEXTAUTH_URL=http://localhost:3000`
- `NEXTAUTH_SECRET=` (générer avec `openssl rand -base64 32`)

---

### 🟠 PHASE 2 : STRUCTURE & CONFIGURATION (2-3 jours)

#### 2.1 — Créer la structure des dossiers

```bash
# Créer les dossiers principaux
mkdir -p components/{ui,layout,home,sermons,events,donations,shared}
mkdir -p lib/{api,hooks,store,utils,config}
mkdir -p types
mkdir -p messages
```

#### 2.2 — Configurer l'API Client

Créer `lib/api/client.ts` (voir `SETUP.md` section 8.1)

#### 2.3 — Configurer TanStack Query

Créer `lib/config/queryClient.ts` :

```typescript
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});
```

Mettre à jour `app/layout.tsx` avec le QueryClientProvider

#### 2.4 — Configurer l'internationalisation

Créer `middleware.ts` (voir `SETUP.md` section 6.1)

Créer les fichiers de traduction :
- `messages/fr.json`
- `messages/en.json`

#### 2.5 — Configurer NextAuth

Créer `lib/auth.ts` (voir `SETUP.md` section 7.1)

Créer `app/api/auth/[...nextauth]/route.ts` :

```typescript
import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth';

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
```

---

### 🟡 PHASE 3 : COMPOSANTS DE LAYOUT (3-4 jours)

#### 3.1 — Créer le Header

`components/layout/Header.tsx` :
- Logo Vineyard
- Navigation principale (Accueil, Événements, Sermons, etc.)
- Bouton "Faire un don"
- Sélecteur de langue FR/EN
- Menu utilisateur (si connecté)
- Version mobile responsive

#### 3.2 — Créer le Footer

`components/layout/Footer.tsx` :
- Informations Vineyard Cameroun
- Liens rapides
- Réseaux sociaux
- Newsletter
- Copyright

#### 3.3 — Créer la Sidebar Admin

`components/layout/AdminSidebar.tsx` :
- Navigation admin
- Indicateurs KPIs
- Menu utilisateur

#### 3.4 — Créer la Sidebar Membre

`components/layout/MemberSidebar.tsx` :
- Navigation espace membre
- Avatar utilisateur
- Notifications

---

### 🟢 PHASE 4 : PAGE D'ACCUEIL (4-5 jours)

#### 4.1 — Créer les sections de la page d'accueil

Basé sur les prototypes HTML dans `files_templates_design/` :

1. **HeroSection** (`components/home/HeroSection.tsx`)
   - Image hero avec overlay
   - Titre "Sacred Sanctuary"
   - CTA "Nous Rejoindre Dimanche"

2. **DNASection** (`components/home/DNASection.tsx`)
   - 3 cartes : Amour Radical, Croissance Spirituelle, Impact Global

3. **EventsSection** (`components/home/EventsSection.tsx`)
   - Bento grid des événements à venir
   - Lien vers calendrier complet

4. **LatestMessageSection** (`components/home/LatestMessageSection.tsx`)
   - Player audio/vidéo du dernier sermon
   - Informations pasteur
   - Liens téléchargement

5. **NewsletterSection** (`components/home/NewsletterSection.tsx`)
   - Formulaire inscription newsletter

#### 4.2 — Assembler la page d'accueil

`app/(public)/page.tsx` :

```typescript
import HeroSection from '@/components/home/HeroSection';
import DNASection from '@/components/home/DNASection';
import EventsSection from '@/components/home/EventsSection';
import LatestMessageSection from '@/components/home/LatestMessageSection';
import NewsletterSection from '@/components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DNASection />
      <EventsSection />
      <LatestMessageSection />
      <NewsletterSection />
    </>
  );
}
```

---

### 🔵 PHASE 5 : PAGES PUBLIQUES (5-7 jours)

#### 5.1 — Page À propos

`app/(public)/a-propos/page.tsx`
- Histoire Vineyard Cameroun
- Mission et valeurs
- Équipe pastorale

#### 5.2 — Page Églises

`app/(public)/eglises/page.tsx`
- Carte interactive (Google Maps)
- Liste des congrégations
- Filtres par ville

`app/(public)/eglises/[slug]/page.tsx`
- Détail d'une église
- Horaires cultes
- Pasteur responsable
- Événements locaux

#### 5.3 — Page Événements

`app/(public)/evenements/page.tsx`
- Calendrier FullCalendar
- Liste filtrée
- Recherche

`app/(public)/evenements/[slug]/page.tsx`
- Détail événement
- Formulaire inscription
- QR code check-in

#### 5.4 — Page Sermons

`app/(public)/sermons/page.tsx`
- Bibliothèque sermons
- Filtres (série, pasteur, date)
- Recherche

`app/(public)/sermons/[slug]/page.tsx`
- Player audio/vidéo Wavesurfer.js
- Notes PDF
- Partage social

#### 5.5 — Page Ministères

`app/(public)/ministeres/page.tsx`
- Grille des ministères
- Filtres

`app/(public)/ministeres/[slug]/page.tsx`
- Détail ministère
- Formulaire implication

#### 5.6 — Page Actualités

`app/(public)/actualites/page.tsx`
- Blog articles
- Filtres catégories

`app/(public)/actualites/[slug]/page.tsx`
- Article complet
- Commentaires

#### 5.7 — Page Dons

`app/(public)/dons/page.tsx`
- Formulaire don
- Choix montant
- Méthodes paiement (MTN, Orange, Carte)
- Campagnes actives

#### 5.8 — Page Contact

`app/(public)/contact/page.tsx`
- Formulaire contact
- Carte localisation
- Informations contact

#### 5.9 — Page Direct

`app/(public)/direct/page.tsx`
- Player YouTube Live
- Chat en direct
- Prochains cultes

---

### 🟣 PHASE 6 : AUTHENTIFICATION (3-4 jours)

#### 6.1 — Page Connexion

`app/(auth)/connexion/page.tsx`
- Formulaire email/MDP
- Boutons OAuth (Google, Facebook)
- Lien "Mot de passe oublié"
- Lien "S'inscrire"

#### 6.2 — Page Inscription

`app/(auth)/inscription/page.tsx`
- Formulaire complet
- Validation Zod
- Confirmation email

#### 6.3 — Page Mot de passe oublié

`app/(auth)/mot-de-passe-oublie/page.tsx`
- Formulaire email
- Envoi lien réinitialisation

#### 6.4 — Page Réinitialisation

`app/(auth)/reinitialiser/[token]/page.tsx`
- Formulaire nouveau MDP
- Validation token

---

### 🟤 PHASE 7 : ESPACE MEMBRE (5-6 jours)

#### 7.1 — Dashboard Membre

`app/mon-espace/page.tsx`
- Vue d'ensemble
- Prochains événements
- Derniers dons
- Notifications

#### 7.2 — Profil

`app/mon-espace/profil/page.tsx`
- Modifier informations
- Avatar
- Préférences

#### 7.3 — Historique Dons

`app/mon-espace/dons/page.tsx`
- Liste dons
- Télécharger reçus PDF
- Statistiques annuelles

#### 7.4 — Événements

`app/mon-espace/evenements/page.tsx`
- Inscriptions en cours
- QR codes check-in
- Historique

#### 7.5 — Favoris

`app/mon-espace/favoris/page.tsx`
- Sermons sauvegardés
- Articles favoris

---

### ⚫ PHASE 8 : BACK-OFFICE ADMIN (7-10 jours)

#### 8.1 — Dashboard Admin

`app/admin/page.tsx`
- KPIs temps réel
- Graphiques Recharts
- Alertes système

#### 8.2 — Gestion Membres

`app/admin/membres/page.tsx`
- Liste membres
- Filtres avancés
- Export Excel

`app/admin/membres/[id]/page.tsx`
- Fiche membre complète
- Historique activité

#### 8.3 — Gestion Événements

`app/admin/evenements/page.tsx`
- CRUD événements
- Gestion inscriptions

#### 8.4 — Gestion Contenus

`app/admin/contenus/page.tsx`
- Articles, sermons, ressources
- Éditeur WYSIWYG

#### 8.5 — Module Finances

`app/admin/finances/page.tsx`
- Dashboard financier
- Flux dons temps réel
- Rapports PDF

---

### ⚪ PHASE 9 : INTÉGRATIONS PAIEMENTS (4-5 jours)

#### 9.1 — Intégration Campay (Mobile Money)

- MTN Mobile Money
- Orange Money
- Webhooks confirmation

#### 9.2 — Intégration Stripe (Carte)

- Formulaire carte
- 3D Secure
- Webhooks

#### 9.3 — Génération Reçus PDF

- PDFKit ou @react-pdf/renderer
- Template reçu fiscal
- Envoi email automatique

---

### 🔘 PHASE 10 : OPTIMISATIONS & TESTS (3-4 jours)

#### 10.1 — Performance

- Lazy loading images
- Code splitting
- Compression assets
- Lighthouse audit

#### 10.2 — SEO

- Métadonnées pages
- Sitemap.xml
- Robots.txt
- Open Graph

#### 10.3 — Accessibilité

- Audit WCAG AA
- Navigation clavier
- Screen readers

#### 10.4 — Tests

- Tests unitaires (Vitest)
- Tests E2E (Playwright)
- Tests accessibilité

---

## 📊 ESTIMATION GLOBALE

| Phase | Durée | Priorité |
|-------|-------|----------|
| Phase 1 : Configuration | 1-2 jours | 🔴 Critique |
| Phase 2 : Structure | 2-3 jours | 🔴 Critique |
| Phase 3 : Layout | 3-4 jours | 🟠 Haute |
| Phase 4 : Accueil | 4-5 jours | 🟠 Haute |
| Phase 5 : Pages publiques | 5-7 jours | 🟡 Moyenne |
| Phase 6 : Auth | 3-4 jours | 🟡 Moyenne |
| Phase 7 : Espace membre | 5-6 jours | 🟢 Normale |
| Phase 8 : Admin | 7-10 jours | 🟢 Normale |
| Phase 9 : Paiements | 4-5 jours | 🔵 Basse |
| Phase 10 : Optimisations | 3-4 jours | 🔵 Basse |

**TOTAL ESTIMÉ : 37-54 jours de développement**

---

## 🎯 OBJECTIFS PAR SPRINT (2 semaines)

### Sprint 1 (Semaines 1-2)
- ✅ Configuration complète (Phases 1-2)
- ✅ Composants layout (Phase 3)
- ✅ Page d'accueil (Phase 4)

### Sprint 2 (Semaines 3-4)
- ✅ Pages publiques principales (Phase 5 : 50%)
- ✅ Authentification (Phase 6)

### Sprint 3 (Semaines 5-6)
- ✅ Pages publiques restantes (Phase 5 : 100%)
- ✅ Espace membre (Phase 7)

### Sprint 4 (Semaines 7-8)
- ✅ Back-office admin (Phase 8 : 50%)

### Sprint 5 (Semaines 9-10)
- ✅ Back-office admin (Phase 8 : 100%)
- ✅ Intégrations paiements (Phase 9)

### Sprint 6 (Semaines 11-12)
- ✅ Optimisations & tests (Phase 10)
- ✅ Déploiement production

---

## 🚀 COMMENCER MAINTENANT

### Étape immédiate (30 minutes)

```bash
# 1. Installer les dépendances principales
npm install @radix-ui/react-slot @radix-ui/react-dialog class-variance-authority clsx tailwind-merge framer-motion lucide-react

# 2. Installer React Hook Form + Zod
npm install react-hook-form @hookform/resolvers zod

# 3. Installer TanStack Query
npm install @tanstack/react-query @tanstack/react-query-devtools

# 4. Installer Zustand
npm install zustand

# 5. Installer Axios
npm install axios

# 6. Installer date-fns
npm install date-fns

# 7. Initialiser shadcn/ui
npx shadcn@latest init

# 8. Installer composants shadcn de base
npx shadcn@latest add button card input

# 9. Créer .env.local
cp .env.example .env.local

# 10. Lancer le serveur
npm run dev
```

---

## 📞 BESOIN D'AIDE ?

Consulter la documentation :
- `README.md` — Vue d'ensemble
- `SETUP.md` — Guide installation détaillé
- `STACK-TECHNIQUE.md` — Stack complète
- `DESIGN.md` — Charte graphique

---

**Que Dieu bénisse ce projet ! 🙏**

*"Tout ce que vous faites, faites-le de bon cœur, comme pour le Seigneur et non pour des hommes." — Colossiens 3:23*

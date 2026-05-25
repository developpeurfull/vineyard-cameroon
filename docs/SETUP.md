# 🚀 GUIDE D'INITIALISATION — VINEYARD CAMEROUN FRONTEND

## ✅ ÉTAPE 1 : PROJET DE BASE (TERMINÉ)

Le projet Next.js 15+ a été initialisé avec succès avec :
- ✅ Next.js 16.2.6
- ✅ React 19.2.4
- ✅ TypeScript 5.x
- ✅ Tailwind CSS 4.x
- ✅ ESLint

---

## 📦 ÉTAPE 2 : INSTALLER LES DÉPENDANCES PRINCIPALES

### 2.1 — UI & Composants

```bash
# shadcn/ui et Radix UI
npm install @radix-ui/react-slot @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-select @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-avatar @radix-ui/react-label @radix-ui/react-separator

# Utilitaires CSS
npm install class-variance-authority clsx tailwind-merge

# Animations
npm install framer-motion

# Icônes
npm install lucide-react
```

### 2.2 — Formulaires & Validation

```bash
npm install react-hook-form @hookform/resolvers zod
```

### 2.3 — État & Data Fetching

```bash
# TanStack Query (React Query)
npm install @tanstack/react-query @tanstack/react-query-devtools

# Zustand (état global)
npm install zustand

# Axios (client HTTP)
npm install axios
```

### 2.4 — Internationalisation

```bash
npm install next-intl
```

### 2.5 — Authentification

```bash
npm install next-auth@beta
```

### 2.6 — Composants Spécialisés

```bash
# Slider/Carousel
npm install swiper

# Calendrier
npm install @fullcalendar/core @fullcalendar/react @fullcalendar/daygrid @fullcalendar/timegrid @fullcalendar/interaction

# Player audio avec forme d'onde
npm install wavesurfer.js

# Graphiques
npm install recharts

# Upload fichiers
npm install react-dropzone

# PDF
npm install @react-pdf/renderer react-pdf

# Recherche
npm install meilisearch
```

### 2.7 — Utilitaires

```bash
npm install date-fns
```

---

## 🎨 ÉTAPE 3 : CONFIGURER SHADCN/UI

### 3.1 — Initialiser shadcn/ui

```bash
npx shadcn@latest init
```

**Réponses aux prompts :**
- Style: `Default`
- Base color: `Slate`
- CSS variables: `Yes`

### 3.2 — Installer les composants de base

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add select
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tabs
npx shadcn@latest add toast
npx shadcn@latest add toaster
npx shadcn@latest add form
npx shadcn@latest add avatar
npx shadcn@latest add badge
npx shadcn@latest add separator
npx shadcn@latest add skeleton
npx shadcn@latest add alert
npx shadcn@latest add calendar
npx shadcn@latest add popover
npx shadcn@latest add sheet
```

---

## 🏗️ ÉTAPE 4 : STRUCTURE DU PROJET

### 4.1 — Architecture des dossiers

```
vineyard-frontend/
│
├── app/                              # App Router Next.js
│   ├── (public)/                     # Routes publiques (sans layout auth)
│   │   ├── page.tsx                  # / — Accueil
│   │   ├── a-propos/
│   │   │   └── page.tsx
│   │   ├── equipe/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── eglises/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── evenements/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── direct/
│   │   │   └── page.tsx
│   │   ├── replays/
│   │   │   └── page.tsx
│   │   ├── sermons/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── ministeres/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── actualites/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── dons/
│   │   │   └── page.tsx
│   │   └── contact/
│   │       └── page.tsx
│   │
│   ├── (auth)/                       # Routes d'authentification
│   │   ├── connexion/
│   │   │   └── page.tsx
│   │   ├── inscription/
│   │   │   └── page.tsx
│   │   ├── mot-de-passe-oublie/
│   │   │   └── page.tsx
│   │   ├── reinitialiser/
│   │   │   └── [token]/
│   │   │       └── page.tsx
│   │   └── verifier-email/
│   │       └── [token]/
│   │           └── page.tsx
│   │
│   ├── mon-espace/                   # Espace membre (protégé)
│   │   ├── layout.tsx                # Layout avec sidebar membre
│   │   ├── page.tsx                  # Dashboard membre
│   │   ├── profil/
│   │   ├── dons/
│   │   ├── evenements/
│   │   ├── lecture/
│   │   ├── favoris/
│   │   ├── cellule/
│   │   ├── notifications/
│   │   ├── annuaire/
│   │   ├── priere/
│   │   ├── temoignage/
│   │   └── parametres/
│   │
│   ├── admin/                        # Back-office admin (protégé)
│   │   ├── layout.tsx                # Layout avec sidebar admin
│   │   ├── page.tsx                  # Dashboard admin
│   │   ├── membres/
│   │   ├── evenements/
│   │   ├── contenus/
│   │   ├── sermons/
│   │   ├── musique/
│   │   ├── ministeres/
│   │   ├── eglises/
│   │   ├── cellules/
│   │   ├── medias/
│   │   ├── newsletter/
│   │   ├── lives/
│   │   ├── moderation/
│   │   ├── logs/
│   │   ├── roles/
│   │   ├── configuration/
│   │   └── finances/                 # Module finances
│   │       ├── page.tsx
│   │       ├── dons/
│   │       ├── saisie/
│   │       ├── validation/
│   │       ├── comptes/
│   │       ├── budget/
│   │       ├── projets/
│   │       ├── campagnes/
│   │       ├── rapport-mensuel/
│   │       ├── bilan/
│   │       ├── audit/
│   │       └── import/
│   │
│   ├── transparence/                 # Page publique transparence financière
│   │   └── page.tsx
│   │
│   ├── api/                          # API Routes Next.js (si nécessaire)
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.ts
│   │
│   ├── layout.tsx                    # Root layout
│   ├── globals.css                   # Styles globaux + Tailwind
│   ├── not-found.tsx                 # Page 404
│   └── error.tsx                     # Page erreur globale
│
├── components/                       # Composants React réutilisables
│   ├── ui/                           # Composants shadcn/ui
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── ...
│   │
│   ├── layout/                       # Composants de layout
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   └── MobileNav.tsx
│   │
│   ├── home/                         # Composants page d'accueil
│   │   ├── HeroSection.tsx
│   │   ├── DNASection.tsx
│   │   ├── EventsSection.tsx
│   │   └── LatestMessageSection.tsx
│   │
│   ├── sermons/                      # Composants sermons
│   │   ├── SermonCard.tsx
│   │   ├── SermonPlayer.tsx
│   │   └── SermonFilters.tsx
│   │
│   ├── events/                       # Composants événements
│   │   ├── EventCard.tsx
│   │   ├── EventCalendar.tsx
│   │   └── EventRegistration.tsx
│   │
│   ├── donations/                    # Composants dons
│   │   ├── DonationForm.tsx
│   │   ├── PaymentMethods.tsx
│   │   └── DonationReceipt.tsx
│   │
│   └── shared/                       # Composants partagés
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       ├── LanguageSwitcher.tsx
│       └── SearchBar.tsx
│
├── lib/                              # Utilitaires et configurations
│   ├── api/                          # Client API
│   │   ├── client.ts                 # Instance Axios configurée
│   │   ├── auth.ts                   # Endpoints auth
│   │   ├── churches.ts               # Endpoints églises
│   │   ├── events.ts                 # Endpoints événements
│   │   ├── sermons.ts                # Endpoints sermons
│   │   ├── donations.ts              # Endpoints dons
│   │   └── ...
│   │
│   ├── hooks/                        # Custom React Hooks
│   │   ├── useAuth.ts
│   │   ├── useChurches.ts
│   │   ├── useEvents.ts
│   │   └── useDonations.ts
│   │
│   ├── store/                        # Zustand stores
│   │   ├── authStore.ts
│   │   ├── uiStore.ts
│   │   └── cartStore.ts
│   │
│   ├── utils/                        # Fonctions utilitaires
│   │   ├── cn.ts                     # Merge classes Tailwind
│   │   ├── formatters.ts             # Formatage dates, montants
│   │   ├── validators.ts             # Schémas Zod
│   │   └── constants.ts              # Constantes globales
│   │
│   └── config/                       # Configurations
│       ├── site.ts                   # Config site (meta, URLs)
│       ├── navigation.ts             # Menus navigation
│       └── queryClient.ts            # Config TanStack Query
│
├── types/                            # Types TypeScript
│   ├── api.ts                        # Types réponses API
│   ├── models.ts                     # Types modèles (User, Church, Event...)
│   └── index.ts                      # Export centralisé
│
├── public/                           # Assets statiques
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── messages/                         # Fichiers i18n
│   ├── fr.json
│   └── en.json
│
├── middleware.ts                     # Middleware Next.js (auth, i18n)
├── next.config.ts                    # Config Next.js
├── tailwind.config.ts                # Config Tailwind
├── tsconfig.json                     # Config TypeScript
├── .env.local                        # Variables d'environnement
├── .env.example                      # Exemple variables env
└── package.json
```

---

## ⚙️ ÉTAPE 5 : CONFIGURATION TAILWIND CSS

### 5.1 — Mettre à jour `tailwind.config.ts`

Ajouter les couleurs du design system Vineyard :

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vineyard Design System Colors
        primary: {
          DEFAULT: "#431076",
          foreground: "#ffffff",
          container: "#5b2d8e",
          "container-foreground": "#cda0ff",
          fixed: "#efdbff",
          "fixed-dim": "#dbb8ff",
          "fixed-foreground": "#2b0053",
          "fixed-variant-foreground": "#5c2e8f",
        },
        secondary: {
          DEFAULT: "#755b00",
          foreground: "#ffffff",
          container: "#fed255",
          "container-foreground": "#735a00",
          fixed: "#ffe08e",
          "fixed-dim": "#ecc246",
          "fixed-foreground": "#241a00",
          "fixed-variant-foreground": "#584400",
        },
        tertiary: {
          DEFAULT: "#432a00",
          foreground: "#ffffff",
          container: "#603f00",
          "container-foreground": "#dbab65",
          fixed: "#ffddb1",
          "fixed-dim": "#f0be76",
          "fixed-foreground": "#291800",
          "fixed-variant-foreground": "#614001",
        },
        surface: {
          DEFAULT: "#fff7ff",
          dim: "#dfd7e1",
          bright: "#fff7ff",
          container: {
            DEFAULT: "#f4ebf5",
            lowest: "#ffffff",
            low: "#f9f1fa",
            high: "#eee6ef",
            highest: "#e8e0e9",
          },
          variant: "#e8e0e9",
          tint: "#7548a9",
        },
        background: "#fff7ff",
        error: {
          DEFAULT: "#ba1a1a",
          foreground: "#ffffff",
          container: "#ffdad6",
          "container-foreground": "#93000a",
        },
        outline: {
          DEFAULT: "#7c7482",
          variant: "#cdc3d2",
        },
        inverse: {
          surface: "#332f36",
          "on-surface": "#f6eef7",
          primary: "#dbb8ff",
        },
      },
      fontFamily: {
        headline: ["var(--font-noto-serif)", "Noto Serif", "serif"],
        body: ["var(--font-inter)", "Inter", "sans-serif"],
        label: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.8rem",
        xl: "1.2rem",
        full: "9999px",
      },
      backdropBlur: {
        glass: "12px",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/forms")],
};

export default config;
```

### 5.2 — Mettre à jour `app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Vineyard Colors */
    --primary: 271 100% 26%;
    --primary-foreground: 0 0% 100%;
    
    --secondary: 45 100% 23%;
    --secondary-foreground: 0 0% 100%;
    
    --background: 300 100% 99%;
    --foreground: 270 10% 12%;
    
    --card: 0 0% 100%;
    --card-foreground: 270 10% 12%;
    
    --popover: 0 0% 100%;
    --popover-foreground: 270 10% 12%;
    
    --muted: 270 20% 92%;
    --muted-foreground: 270 5% 45%;
    
    --accent: 45 100% 50%;
    --accent-foreground: 270 10% 12%;
    
    --destructive: 0 84% 42%;
    --destructive-foreground: 0 0% 100%;
    
    --border: 270 10% 80%;
    --input: 270 10% 80%;
    --ring: 271 100% 26%;
    
    --radius: 0.5rem;
  }
  
  .dark {
    --primary: 271 100% 85%;
    --primary-foreground: 271 100% 10%;
    
    --background: 270 10% 5%;
    --foreground: 270 5% 95%;
    
    --card: 270 10% 8%;
    --card-foreground: 270 5% 95%;
    
    --muted: 270 10% 15%;
    --muted-foreground: 270 5% 65%;
    
    --border: 270 10% 20%;
    --input: 270 10% 20%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  
  body {
    @apply bg-background text-foreground font-body;
    font-feature-settings: "rlig" 1, "calt" 1;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply font-headline;
  }
}

@layer utilities {
  .glass-nav {
    @apply bg-surface/80 backdrop-blur-glass;
  }
  
  .grain-overlay {
    position: relative;
  }
  
  .grain-overlay::before {
    content: "";
    position: absolute;
    inset: 0;
    opacity: 0.03;
    pointer-events: none;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
    z-index: 1;
  }
}
```

---

## 🌍 ÉTAPE 6 : CONFIGURATION INTERNATIONALISATION (i18n)

### 6.1 — Créer `middleware.ts`

```typescript
import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from './lib/config/i18n';

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed'
});

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
```

### 6.2 — Créer `lib/config/i18n.ts`

```typescript
export const locales = ['fr', 'en'] as const;
export const defaultLocale = 'fr' as const;

export type Locale = (typeof locales)[number];
```

### 6.3 — Créer les fichiers de traduction

**`messages/fr.json`**
```json
{
  "nav": {
    "home": "Accueil",
    "about": "À propos",
    "events": "Événements",
    "sermons": "Sermons",
    "ministries": "Ministères",
    "churches": "Églises",
    "donate": "Faire un don",
    "contact": "Contact"
  },
  "home": {
    "hero": {
      "title": "Sacred Sanctuary",
      "subtitle": "Une communauté enracinée dans la grâce"
    }
  }
}
```

**`messages/en.json`**
```json
{
  "nav": {
    "home": "Home",
    "about": "About",
    "events": "Events",
    "sermons": "Sermons",
    "ministries": "Ministries",
    "churches": "Churches",
    "donate": "Donate",
    "contact": "Contact"
  },
  "home": {
    "hero": {
      "title": "Sacred Sanctuary",
      "subtitle": "A community rooted in grace"
    }
  }
}
```

---

## 🔐 ÉTAPE 7 : CONFIGURATION NEXT-AUTH

### 7.1 — Créer `lib/auth.ts`

```typescript
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import axios from "axios";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/login`,
            {
              email: credentials?.email,
              password: credentials?.password
            }
          );
          
          if (response.data.success) {
            return response.data.data;
          }
          return null;
        } catch (error) {
          return null;
        }
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!
    })
  ],
  pages: {
    signIn: "/connexion",
    error: "/connexion"
  },
  session: {
    strategy: "jwt"
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.accessToken = token.accessToken;
      }
      return session;
    }
  }
};
```

---

## 🔌 ÉTAPE 8 : CONFIGURATION API CLIENT

### 8.1 — Créer `lib/api/client.ts`

```typescript
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token JWT
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Intercepteur pour gérer les erreurs
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Rediriger vers la page de connexion
      window.location.href = '/connexion';
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

---

## 📝 ÉTAPE 9 : VARIABLES D'ENVIRONNEMENT

### 9.1 — Créer `.env.local`

```env
# API Backend
NEXT_PUBLIC_API_URL=http://localhost:3001

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=votre_secret_aleatoire_minimum_32_caracteres

# OAuth Google
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# OAuth Facebook
FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=

# Cloudinary (pour affichage images)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=

# Meilisearch
NEXT_PUBLIC_MEILISEARCH_HOST=
NEXT_PUBLIC_MEILISEARCH_API_KEY=

# Stripe (paiements)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Campay (Mobile Money)
NEXT_PUBLIC_CAMPAY_PUBLIC_KEY=
```

### 9.2 — Créer `.env.example`

```env
# API Backend
NEXT_PUBLIC_API_URL=http://localhost:3001

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=

# OAuth Google
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# OAuth Facebook
FACEBOOK_CLIENT_ID=
FACEBOOK_CLIENT_SECRET=

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=

# Meilisearch
NEXT_PUBLIC_MEILISEARCH_HOST=
NEXT_PUBLIC_MEILISEARCH_API_KEY=

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Campay
NEXT_PUBLIC_CAMPAY_PUBLIC_KEY=
```

---

## ✅ ÉTAPE 10 : VÉRIFICATION FINALE

### 10.1 — Lancer le serveur de développement

```bash
npm run dev
```

Le site devrait être accessible sur `http://localhost:3000`

### 10.2 — Vérifier que tout fonctionne

- ✅ Next.js démarre sans erreur
- ✅ Tailwind CSS est appliqué
- ✅ TypeScript compile sans erreur
- ✅ Les fonts sont chargées

---

## 📚 PROCHAINES ÉTAPES

1. **Créer les composants de layout** (Header, Footer, Sidebar)
2. **Implémenter la page d'accueil** avec les sections du design
3. **Configurer TanStack Query** pour les appels API
4. **Créer les hooks personnalisés** (useAuth, useChurches, etc.)
5. **Implémenter l'authentification** avec NextAuth
6. **Créer les pages publiques** (églises, événements, sermons)
7. **Implémenter l'espace membre**
8. **Créer le back-office admin**
9. **Intégrer les paiements** (Stripe + Campay)
10. **Tests et optimisations**

---

## 🆘 AIDE & RESSOURCES

- **Next.js 15 Docs:** https://nextjs.org/docs
- **shadcn/ui:** https://ui.shadcn.com
- **Tailwind CSS:** https://tailwindcss.com/docs
- **TanStack Query:** https://tanstack.com/query/latest
- **next-intl:** https://next-intl-docs.vercel.app

---

**Développé avec ❤️ pour Vineyard Cameroun**

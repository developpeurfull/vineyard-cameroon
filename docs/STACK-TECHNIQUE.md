# 🛠️ STACK TECHNIQUE FRONTEND — VINEYARD CAMEROUN

## Vue d'ensemble

Application web moderne construite avec **Next.js 15+**, **React 19**, et **TypeScript**, suivant les meilleures pratiques de développement frontend en 2026.

---

## 🎯 ARCHITECTURE GLOBALE

```
┌─────────────────────────────────────────────────────────┐
│                    UTILISATEUR                          │
│              (Navigateur Web / Mobile)                  │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│              NEXT.JS 15 FRONTEND                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │  App Router (RSC + Client Components)            │  │
│  │  • Pages publiques (SSG/ISR)                     │  │
│  │  • Pages authentifiées (SSR)                     │  │
│  │  • API Routes (si nécessaire)                    │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  UI Layer                                         │  │
│  │  • React 19 Components                           │  │
│  │  • shadcn/ui + Radix UI                          │  │
│  │  • Tailwind CSS 4                                │  │
│  │  • Framer Motion (animations)                    │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  State Management                                 │  │
│  │  • TanStack Query (server state)                 │  │
│  │  • Zustand (client state)                        │  │
│  │  • React Hook Form (forms)                       │  │
│  └──────────────────────────────────────────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Data Layer                                       │  │
│  │  • Axios (HTTP client)                           │  │
│  │  • NextAuth (authentication)                     │  │
│  │  • Zod (validation)                              │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────┐
│           API BACKEND (Node.js/Express)                 │
│              http://localhost:3001                      │
└─────────────────────────────────────────────────────────┘
```

---

## 📦 DÉPENDANCES PRINCIPALES

### Core Framework

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **next** | 16.2.6 | Framework React avec SSR/SSG/ISR | ✅ |
| **react** | 19.2.4 | Bibliothèque UI | ✅ |
| **react-dom** | 19.2.4 | Rendu React pour le web | ✅ |
| **typescript** | 5.x | Typage statique JavaScript | ✅ |

### Styling & UI

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **tailwindcss** | 4.x | Framework CSS utility-first | ✅ |
| **@tailwindcss/forms** | 0.5.x | Styles formulaires Tailwind | ✅ |
| **tailwindcss-animate** | 1.x | Animations Tailwind | ✅ |
| **class-variance-authority** | 0.7.x | Variantes composants | ✅ |
| **clsx** | 2.x | Utilitaire classes conditionnelles | ✅ |
| **tailwind-merge** | 2.x | Merge classes Tailwind | ✅ |
| **framer-motion** | 11.x | Animations React | ✅ |
| **lucide-react** | 0.x | Icônes React | ✅ |

### UI Components (shadcn/ui + Radix UI)

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **@radix-ui/react-slot** | 1.x | Composition composants | ✅ |
| **@radix-ui/react-dialog** | 1.x | Modales accessibles | ✅ |
| **@radix-ui/react-dropdown-menu** | 2.x | Menus déroulants | ✅ |
| **@radix-ui/react-select** | 2.x | Select accessibles | ✅ |
| **@radix-ui/react-tabs** | 1.x | Onglets accessibles | ✅ |
| **@radix-ui/react-toast** | 1.x | Notifications toast | ✅ |
| **@radix-ui/react-avatar** | 1.x | Avatars | ✅ |
| **@radix-ui/react-label** | 2.x | Labels formulaires | ✅ |
| **@radix-ui/react-separator** | 1.x | Séparateurs | ✅ |

### Forms & Validation

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **react-hook-form** | 7.x | Gestion formulaires performante | ✅ |
| **@hookform/resolvers** | 3.x | Résolveurs validation RHF | ✅ |
| **zod** | 3.x | Validation schémas TypeScript | ✅ |

### State Management

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **@tanstack/react-query** | 5.x | Gestion état serveur + cache | ✅ |
| **@tanstack/react-query-devtools** | 5.x | DevTools React Query | ✅ |
| **zustand** | 4.x | État global client léger | ✅ |

### Data Fetching & API

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **axios** | 1.x | Client HTTP | ✅ |
| **next-auth** | 5.x (beta) | Authentification Next.js | ✅ |

### Internationalisation

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **next-intl** | 3.x | i18n pour Next.js App Router | ✅ |

### Composants Spécialisés

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **swiper** | 11.x | Slider/carousel moderne | ✅ |
| **@fullcalendar/core** | 6.x | Calendrier interactif (core) | ✅ |
| **@fullcalendar/react** | 6.x | Wrapper React FullCalendar | ✅ |
| **@fullcalendar/daygrid** | 6.x | Vue grille calendrier | ✅ |
| **@fullcalendar/timegrid** | 6.x | Vue horaire calendrier | ✅ |
| **@fullcalendar/interaction** | 6.x | Interactions calendrier | ✅ |
| **wavesurfer.js** | 7.x | Player audio avec forme d'onde | ✅ |
| **recharts** | 2.x | Graphiques React | ✅ |
| **react-dropzone** | 14.x | Upload fichiers drag-and-drop | ✅ |
| **@react-pdf/renderer** | 3.x | Génération PDF React | ✅ |
| **react-pdf** | 7.x | Affichage PDF dans navigateur | ✅ |

### Recherche

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **meilisearch** | 0.x | Client recherche instantanée | ✅ |

### Utilitaires

| Package | Version | Description | Gratuit |
|---------|---------|-------------|---------|
| **date-fns** | 3.x | Manipulation dates | ✅ |

---

## 🎨 DESIGN SYSTEM

### Palette de Couleurs

```typescript
// Couleurs principales Vineyard
primary: "#431076"        // Violet profond (spiritualité)
secondary: "#755b00"      // Or/Ambre (générosité)
tertiary: "#432a00"       // Brun terre (ancrage)

// Surfaces
surface: "#fff7ff"        // Blanc cassé
background: "#fff7ff"     // Fond principal

// États
error: "#ba1a1a"          // Rouge erreur
success: "#00c853"        // Vert succès
warning: "#ff6f00"        // Orange avertissement
```

### Typographie

```typescript
// Fonts
headline: "Noto Serif"    // Titres (caractère, histoire)
body: "Inter"             // Corps de texte (lisibilité)
label: "Inter"            // Labels et boutons

// Échelle typographique
Display: 80px / 5rem      // Hero statements
H1: 60px / 3.75rem        // Titres sections
H2: 36px / 2.25rem        // Sous-titres
Body Large: 20px / 1.25rem // Intro
Body: 16px / 1rem         // Texte standard
Label: 14px / 0.875rem    // Boutons, tags
```

### Espacements

```typescript
// Système 8px
xs: 0.5rem  // 8px
sm: 1rem    // 16px
md: 1.5rem  // 24px
lg: 2rem    // 32px
xl: 3rem    // 48px
2xl: 4rem   // 64px
```

### Bordures

```typescript
DEFAULT: 0.25rem  // 4px
lg: 0.8rem        // 12.8px
xl: 1.2rem        // 19.2px
full: 9999px      // Cercle complet
```

---

## 🏗️ PATTERNS D'ARCHITECTURE

### 1. Server Components vs Client Components

```typescript
// ✅ Server Component (par défaut)
// app/eglises/page.tsx
export default async function ChurchesPage() {
  const churches = await getChurches(); // Fetch côté serveur
  return <ChurchesList churches={churches} />;
}

// ✅ Client Component (interactivité)
// components/ChurchesList.tsx
'use client';
export function ChurchesList({ churches }) {
  const [filter, setFilter] = useState('');
  // ... logique interactive
}
```

### 2. Data Fetching avec TanStack Query

```typescript
// lib/hooks/useChurches.ts
import { useQuery } from '@tanstack/react-query';
import { getChurches } from '@/lib/api/churches';

export function useChurches() {
  return useQuery({
    queryKey: ['churches'],
    queryFn: getChurches,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

// Utilisation dans un composant
'use client';
function ChurchesPage() {
  const { data, isLoading, error } = useChurches();
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage />;
  
  return <ChurchesList churches={data} />;
}
```

### 3. Gestion des Formulaires

```typescript
// components/DonationForm.tsx
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const donationSchema = z.object({
  amount: z.number().min(500, "Montant minimum 500 XAF"),
  method: z.enum(['mtn', 'orange', 'card']),
  phone: z.string().regex(/^6[0-9]{8}$/, "Numéro invalide"),
});

type DonationForm = z.infer<typeof donationSchema>;

export function DonationForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<DonationForm>({
    resolver: zodResolver(donationSchema),
  });
  
  const onSubmit = async (data: DonationForm) => {
    // Traitement du don
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Champs formulaire */}
    </form>
  );
}
```

### 4. État Global avec Zustand

```typescript
// lib/store/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
```

### 5. Middleware pour Protection Routes

```typescript
// middleware.ts
import { withAuth } from 'next-auth/middleware';
import createIntlMiddleware from 'next-intl/middleware';

const intlMiddleware = createIntlMiddleware({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
});

export default withAuth(
  function middleware(req) {
    return intlMiddleware(req);
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Routes protégées
        if (req.nextUrl.pathname.startsWith('/mon-espace')) {
          return !!token;
        }
        if (req.nextUrl.pathname.startsWith('/admin')) {
          return token?.role === 'SUPER_ADMIN' || token?.role === 'ADMIN_FINANCE';
        }
        return true;
      },
    },
  }
);

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
```

---

## 🚀 OPTIMISATIONS PERFORMANCE

### 1. Images Next.js

```typescript
import Image from 'next/image';

<Image
  src="/images/hero.jpg"
  alt="Vineyard Cameroun"
  width={1920}
  height={1080}
  priority // Pour images above-the-fold
  placeholder="blur"
  blurDataURL="data:image/..." // Placeholder flou
/>
```

### 2. Lazy Loading Composants

```typescript
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <LoadingSpinner />,
  ssr: false, // Désactiver SSR si nécessaire
});
```

### 3. Code Splitting Routes

```typescript
// Automatique avec App Router
// Chaque page est un bundle séparé
app/
  ├── page.tsx           // Bundle: /
  ├── eglises/
  │   └── page.tsx       // Bundle: /eglises
  └── sermons/
      └── page.tsx       // Bundle: /sermons
```

### 4. Caching Stratégies

```typescript
// ISR (Incremental Static Regeneration)
export const revalidate = 3600; // Revalider toutes les heures

// SSG avec revalidation
export async function generateStaticParams() {
  const churches = await getChurches();
  return churches.map((church) => ({
    slug: church.slug,
  }));
}
```

---

## 📱 RESPONSIVE DESIGN

### Breakpoints Tailwind

```typescript
sm: '640px'   // Mobile landscape
md: '768px'   // Tablette
lg: '1024px'  // Desktop
xl: '1280px'  // Large desktop
2xl: '1536px' // Extra large
```

### Mobile-First Approach

```tsx
<div className="
  w-full           // Mobile: 100%
  md:w-1/2         // Tablette: 50%
  lg:w-1/3         // Desktop: 33%
  px-4             // Mobile: padding 16px
  md:px-8          // Tablette: padding 32px
">
  Contenu responsive
</div>
```

---

## 🔒 SÉCURITÉ

### 1. Protection CSRF

```typescript
// Automatique avec NextAuth
// Tokens CSRF générés pour chaque session
```

### 2. Validation Côté Client

```typescript
// Toujours valider avec Zod avant envoi
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
```

### 3. Sanitization Inputs

```typescript
// Utiliser DOMPurify pour HTML user-generated
import DOMPurify from 'isomorphic-dompurify';

const clean = DOMPurify.sanitize(dirtyHTML);
```

### 4. Headers Sécurité

```typescript
// next.config.ts
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
];
```

---

## 📊 MONITORING & ANALYTICS

### 1. Vercel Analytics (Gratuit)

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 2. Error Tracking avec Sentry

```typescript
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

---

## 🧪 TESTING (Phase Future)

### Stack de Tests Recommandée

```bash
# Testing Library
npm install -D @testing-library/react @testing-library/jest-dom

# Vitest (alternative Jest)
npm install -D vitest @vitejs/plugin-react

# Playwright (E2E)
npm install -D @playwright/test
```

---

## 📚 RESSOURCES & DOCUMENTATION

- **Next.js:** https://nextjs.org/docs
- **React 19:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com
- **shadcn/ui:** https://ui.shadcn.com
- **TanStack Query:** https://tanstack.com/query
- **Zustand:** https://zustand-demo.pmnd.rs
- **next-intl:** https://next-intl-docs.vercel.app
- **NextAuth:** https://next-auth.js.org

---

**Stack 100% gratuite et production-ready pour Vineyard Cameroun** 🍇

# 🍇 VINEYARD CAMEROUN — FRONTEND

Plateforme numérique moderne pour le mouvement des Églises Vineyard Cameroun.

## 🎯 Vue d'ensemble

Application web fullstack construite avec **Next.js 16+**, **React 19**, et **TypeScript**, offrant une expérience utilisateur moderne et accessible pour la communauté Vineyard Cameroun.

### Fonctionnalités Principales

- ✅ **Zone Publique** — 18 pages accessibles sans connexion
- ✅ **Authentification** — Connexion email/MDP + OAuth (Google, Facebook)
- ✅ **Espace Membre** — Dashboard personnel avec historique dons, événements, favoris
- ✅ **Back-office Admin** — Gestion complète contenus, membres, finances
- ✅ **Module Finances** — Comptabilité transparente avec rapports PDF
- ✅ **Dons en ligne** — MTN MoMo, Orange Money, Carte bancaire
- ✅ **Bilingue** — Français / English
- ✅ **Mobile-First** — Optimisé pour smartphones camerounais

---

## 🚀 Démarrage Rapide

### Prérequis

- **Node.js** 18+ (LTS recommandé)
- **npm** ou **yarn**
- **Backend API** en cours d'exécution sur `http://localhost:3001`

### Installation

```bash
# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env.local

# Configurer les variables d'environnement
# Éditer .env.local avec vos clés API

# Lancer le serveur de développement
npm run dev
```

Le site sera accessible sur **http://localhost:3000**

---

## 📦 Stack Technique

| Technologie | Version | Usage |
|-------------|---------|-------|
| **Next.js** | 16.2.6 | Framework React SSR/SSG |
| **React** | 19.2.4 | Bibliothèque UI |
| **TypeScript** | 5.x | Typage statique |
| **Tailwind CSS** | 4.x | Framework CSS |
| **shadcn/ui** | Latest | Composants UI accessibles |
| **TanStack Query** | 5.x | Gestion état serveur |
| **Zustand** | 4.x | État global client |
| **next-intl** | 3.x | Internationalisation FR/EN |
| **NextAuth** | 5.x | Authentification |
| **Framer Motion** | 11.x | Animations |

Voir [STACK-TECHNIQUE.md](./STACK-TECHNIQUE.md) pour la liste complète.

---

## 🏗️ Structure du Projet

```
vineyard-frontend/
├── app/                    # App Router Next.js
│   ├── (public)/          # Routes publiques
│   ├── (auth)/            # Authentification
│   ├── mon-espace/        # Espace membre
│   └── admin/             # Back-office
├── components/            # Composants React
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Header, Footer, Sidebar
│   └── shared/           # Composants partagés
├── lib/                   # Utilitaires
│   ├── api/              # Client API
│   ├── hooks/            # Custom hooks
│   ├── store/            # Zustand stores
│   └── utils/            # Fonctions utilitaires
├── types/                 # Types TypeScript
├── messages/              # Fichiers i18n (fr.json, en.json)
└── public/                # Assets statiques
```

---

## 🎨 Design System

Le projet utilise le **Sacred Sanctuary Design System** avec :

- **Couleurs principales :**
  - Primary: `#431076` (Violet Vineyard)
  - Secondary: `#755b00` (Or Cameroun)
  - Tertiary: `#432a00` (Terre Africaine)

- **Typographie :**
  - Headlines: **Noto Serif** (caractère, histoire)
  - Body: **Inter** (lisibilité moderne)

- **Principes :**
  - Mobile-first responsive
  - Accessibilité WCAG AA minimum
  - Glassmorphism pour navigation
  - Grain overlay 3% pour texture

Voir [files_templates_design/DESIGN.md](./files_templates_design/DESIGN.md) pour la charte complète.

---

## 🔧 Scripts Disponibles

```bash
# Développement
npm run dev          # Lancer serveur dev (port 3000)

# Production
npm run build        # Build optimisé pour production
npm run start        # Lancer serveur production

# Qualité Code
npm run lint         # Vérifier erreurs ESLint
```

---

## 🌍 Internationalisation

Le site est disponible en **Français** (par défaut) et **English**.

---

## 🔐 Authentification

Le projet utilise **NextAuth v5** avec support :

- ✅ Email/Mot de passe
- ✅ OAuth Google
- ✅ OAuth Facebook

---

## 📡 API Backend

Le frontend communique avec l'API backend via **Axios**.

### Configuration

```env
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## 🎯 Pages Principales

### Zone Publique (18 pages)

- `/` — Accueil
- `/a-propos` — Histoire et mission
- `/equipe` — Pasteurs nationaux
- `/eglises` — Carte des congrégations
- `/evenements` — Calendrier événements
- `/direct` — Culte en direct
- `/sermons` — Bibliothèque sermons
- `/ministeres` — Ministères Vineyard
- `/actualites` — Blog
- `/dons` — Formulaire don en ligne
- `/contact` — Formulaire contact

### Espace Membre (12 pages)

- `/mon-espace` — Dashboard personnel
- `/mon-espace/profil` — Modifier profil
- `/mon-espace/dons` — Historique dons + reçus PDF
- `/mon-espace/evenements` — Inscriptions événements
- `/mon-espace/favoris` — Sermons sauvegardés

### Back-office Admin (18+ pages)

- `/admin` — Dashboard KPIs
- `/admin/membres` — Gestion membres
- `/admin/evenements` — CRUD événements
- `/admin/contenus` — Articles, sermons
- `/admin/finances` — Module comptable complet

---

## 💳 Paiements en Ligne

### Mobile Money (Cameroun)

- **MTN Mobile Money**
- **Orange Money**

Via l'API **Campay**

### Carte Bancaire (Diaspora)

Via **Stripe**

---

## 📱 Responsive Design

Le site est optimisé pour tous les écrans :

- 📱 **Mobile** : 320px - 767px
- 📱 **Tablette** : 768px - 1023px
- 💻 **Desktop** : 1024px+

---

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

---

## 📚 Documentation

- [SETUP.md](./SETUP.md) — Guide d'installation complet
- [STACK-TECHNIQUE.md](./STACK-TECHNIQUE.md) — Stack détaillée
- [DESIGN.md](./files_templates_design/DESIGN.md) — Charte graphique

---

## 📄 Licence

Ce projet est la propriété de **Vineyard Cameroun**. Tous droits réservés.

---

## 📞 Contact

**Vineyard Cameroun**
- 🌐 Site web : https://vineyardcameroun.org
- 📧 Email : contact@vineyardcameroun.org
- 📍 Adresse : Douala / Yaoundé, Cameroun

---

## 🙏 Remerciements

Développé avec ❤️ pour la gloire de Dieu et le service de la communauté Vineyard Cameroun.

*"Ta parole est une lampe à mes pieds, et une lumière sur mon sentier." — Psaume 119:105*

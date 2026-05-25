# Script PowerShell pour créer l'architecture complète du projet Vineyard Frontend
# Exécuter avec: .\create-architecture.ps1

Write-Host "🚀 Création de l'architecture Vineyard Cameroun Frontend..." -ForegroundColor Green

# Créer les fichiers .gitkeep dans les dossiers vides pour les tracker avec Git
$folders = @(
    "components/ui",
    "components/layout",
    "components/home",
    "components/sermons",
    "components/events",
    "components/donations",
    "components/shared",
    "lib/api",
    "lib/hooks",
    "lib/store",
    "lib/utils",
    "lib/config",
    "types"
)

foreach ($folder in $folders) {
    $gitkeepPath = Join-Path $folder ".gitkeep"
    if (!(Test-Path $gitkeepPath)) {
        New-Item -ItemType File -Path $gitkeepPath -Force | Out-Null
        Write-Host "✅ Créé: $gitkeepPath" -ForegroundColor Cyan
    }
}

# Créer les fichiers de traduction i18n
$frJson = @"
{
  "nav": {
    "home": "Accueil",
    "about": "À propos",
    "team": "Équipe",
    "churches": "Églises",
    "events": "Événements",
    "live": "Direct",
    "replays": "Replays",
    "sermons": "Sermons",
    "ministries": "Ministères",
    "news": "Actualités",
    "donate": "Faire un don",
    "contact": "Contact"
  },
  "home": {
    "hero": {
      "title": "Sacred Sanctuary",
      "subtitle": "Une communauté enracinée dans la grâce, s'épanouissant dans l'amour radical et le service au cœur du Cameroun."
    }
  }
}
"@

$enJson = @"
{
  "nav": {
    "home": "Home",
    "about": "About",
    "team": "Team",
    "churches": "Churches",
    "events": "Events",
    "live": "Live",
    "replays": "Replays",
    "sermons": "Sermons",
    "ministries": "Ministries",
    "news": "News",
    "donate": "Donate",
    "contact": "Contact"
  },
  "home": {
    "hero": {
      "title": "Sacred Sanctuary",
      "subtitle": "A community rooted in grace, flourishing in radical love and service in the heart of Cameroon."
    }
  }
}
"@

Set-Content -Path "messages/fr.json" -Value $frJson -Encoding UTF8
Set-Content -Path "messages/en.json" -Value $enJson -Encoding UTF8
Write-Host "✅ Créé: messages/fr.json et messages/en.json" -ForegroundColor Cyan

# Créer le fichier middleware.ts
$middlewareContent = @"
import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['fr', 'en'],
  defaultLocale: 'fr',
  localePrefix: 'as-needed'
});

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
"@

Set-Content -Path "middleware.ts" -Value $middlewareContent -Encoding UTF8
Write-Host "✅ Créé: middleware.ts" -ForegroundColor Cyan

# Créer le fichier lib/utils/cn.ts
$cnContent = @"
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utilitaire pour merger les classes Tailwind CSS
 * Combine clsx et tailwind-merge pour éviter les conflits de classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
"@

Set-Content -Path "lib/utils/cn.ts" -Value $cnContent -Encoding UTF8
Write-Host "✅ Créé: lib/utils/cn.ts" -ForegroundColor Cyan

# Créer le fichier lib/utils/constants.ts
$constantsContent = @"
// Rôles utilisateurs
export const ROLES = {
  VISITOR: 'VISITOR',
  MEMBER: 'MEMBER',
  CELL_LEADER: 'CELL_LEADER',
  PASTOR: 'PASTOR',
  ADMIN_FINANCE: 'ADMIN_FINANCE',
  SUPER_ADMIN: 'SUPER_ADMIN',
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];

// Statuts
export const STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  PENDING: 'PENDING',
  ARCHIVED: 'ARCHIVED',
} as const;

// Types de contenus
export const CONTENT_TYPES = {
  SERMON: 'SERMON',
  ARTICLE: 'ARTICLE',
  STUDY: 'STUDY',
  RESOURCE: 'RESOURCE',
} as const;

// Méthodes de paiement
export const PAYMENT_METHODS = {
  MTN: 'MTN_MOMO',
  ORANGE: 'ORANGE_MONEY',
  CARD: 'CARD',
  BANK_TRANSFER: 'BANK_TRANSFER',
  CASH: 'CASH',
} as const;

// Devises
export const CURRENCIES = {
  XAF: 'XAF', // Franc CFA
  EUR: 'EUR',
  USD: 'USD',
} as const;
"@

Set-Content -Path "lib/utils/constants.ts" -Value $constantsContent -Encoding UTF8
Write-Host "✅ Créé: lib/utils/constants.ts" -ForegroundColor Cyan

# Créer le fichier lib/api/client.ts
$apiClientContent = @"
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 secondes
});

// Intercepteur pour ajouter le token JWT
apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');
      if (token) {
        config.headers.Authorization = ``Bearer `${token}``;
      }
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
      if (typeof window !== 'undefined') {
        window.location.href = '/connexion';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
"@

Set-Content -Path "lib/api/client.ts" -Value $apiClientContent -Encoding UTF8
Write-Host "✅ Créé: lib/api/client.ts" -ForegroundColor Cyan

# Créer le fichier lib/config/site.ts
$siteConfigContent = @"
export const siteConfig = {
  name: 'Vineyard Cameroun',
  description: 'Plateforme numérique du mouvement des Églises Vineyard Cameroun',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  ogImage: '/og-image.jpg',
  links: {
    facebook: 'https://facebook.com/vineyardcameroun',
    youtube: 'https://youtube.com/@vineyardcameroun',
    instagram: 'https://instagram.com/vineyardcameroun',
  },
  contact: {
    email: 'contact@vineyardcameroun.org',
    phone: '+237 6XX XX XX XX',
    address: 'Douala / Yaoundé, Cameroun',
  },
};
"@

Set-Content -Path "lib/config/site.ts" -Value $siteConfigContent -Encoding UTF8
Write-Host "✅ Créé: lib/config/site.ts" -ForegroundColor Cyan

# Créer le fichier types/index.ts
$typesContent = @"
// Types de base
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  phone?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Church {
  id: string;
  name: string;
  slug: string;
  city: string;
  address: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  email?: string;
  description?: string;
  coverImage?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description?: string;
  startDate: string;
  endDate?: string;
  location?: string;
  coverImage?: string;
  category: string;
  maxParticipants?: number;
  registrationDeadline?: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Content {
  id: string;
  title: string;
  slug: string;
  type: 'SERMON' | 'ARTICLE' | 'STUDY' | 'RESOURCE';
  excerpt?: string;
  content?: string;
  coverImage?: string;
  audioUrl?: string;
  videoUrl?: string;
  pdfUrl?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Donation {
  id: string;
  amount: number;
  currency: string;
  method: string;
  status: string;
  reference: string;
  userId?: string;
  campaignId?: string;
  createdAt: string;
}

// Types API
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: any;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
"@

Set-Content -Path "types/index.ts" -Value $typesContent -Encoding UTF8
Write-Host "✅ Créé: types/index.ts" -ForegroundColor Cyan

Write-Host "`n✨ Architecture créée avec succès!" -ForegroundColor Green
Write-Host "`n📋 Prochaines étapes:" -ForegroundColor Yellow
Write-Host "1. Installer les dépendances: npm install clsx tailwind-merge next-intl axios" -ForegroundColor White
Write-Host "2. Configurer Tailwind CSS (voir SETUP.md section 5)" -ForegroundColor White
Write-Host "3. Initialiser shadcn/ui: npx shadcn@latest init" -ForegroundColor White
Write-Host "4. Créer les composants de layout (Header, Footer)" -ForegroundColor White

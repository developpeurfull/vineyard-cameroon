// ═══════════════════════════════════════════════════════════
// CONSTANTES — Vineyard Cameroun
// Valeurs fixes partagées dans tout le frontend
// ═══════════════════════════════════════════════════════════

// Rôles utilisateurs
export const ROLES = {
  VISITOR: "VISITOR",
  MEMBER: "MEMBER",
  CELL_LEADER: "CELL_LEADER",
  PASTOR: "PASTOR",
  ADMIN_FINANCE: "ADMIN_FINANCE",
  SUPER_ADMIN: "SUPER_ADMIN",
} as const;

// Types de contenu
export const CONTENT_TYPES = {
  SERMON: "SERMON",
  ARTICLE: "ARTICLE",
  STUDY: "STUDY",
  RESOURCE: "RESOURCE",
} as const;

// Méthodes de paiement
export const PAYMENT_METHODS = {
  MTN_MOMO: "MTN_MOMO",
  ORANGE_MONEY: "ORANGE_MONEY",
  CARD: "CARD",
  TRANSFER: "TRANSFER",
} as const;

// Labels des méthodes de paiement
export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  MTN_MOMO: "MTN Mobile Money",
  ORANGE_MONEY: "Orange Money",
  CARD: "Carte bancaire",
  TRANSFER: "Virement bancaire",
};

// Catégories d'événements
export const EVENT_CATEGORIES = {
  CULTE: "CULTE",
  CONFERENCE: "CONFERENCE",
  RETRAITE: "RETRAITE",
  JEUNESSE: "JEUNESSE",
  FORMATION: "FORMATION",
  AUTRE: "AUTRE",
} as const;

// Labels des catégories d'événements
export const EVENT_CATEGORY_LABELS: Record<string, string> = {
  CULTE: "Culte",
  CONFERENCE: "Conférence",
  RETRAITE: "Retraite",
  JEUNESSE: "Jeunesse",
  FORMATION: "Formation",
  AUTRE: "Autre",
};

// Monnaie par défaut (Franc CFA)
export const DEFAULT_CURRENCY = "XAF";

// Fuseau horaire Cameroun
export const CAMEROON_TIMEZONE = "Africa/Douala";

// Langues supportées
export const LOCALES = ["fr", "en"] as const;
export const DEFAULT_LOCALE = "fr";

// Pagination par défaut
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;

// Montants de dons suggérés (en XAF)
export const SUGGESTED_DONATION_AMOUNTS = [
  1000, 2000, 5000, 10000, 25000, 50000,
];

// Réseaux sociaux Vineyard Cameroun
export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/vineyardcameroun",
  youtube: "https://youtube.com/@vineyardcameroun",
  instagram: "https://instagram.com/vineyardcameroun",
};

// Contact
export const CONTACT_INFO = {
  email: "contact@vineyardcameroun.org",
  phone: "+237 6XX XXX XXX",
  address: "B.P. 1234, Douala, Cameroun",
};

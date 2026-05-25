// ═══════════════════════════════════════════════════════════
// TYPES MODÈLES — Vineyard Cameroun
// Correspondent aux tables de la base de données backend
// ═══════════════════════════════════════════════════════════

// Rôles utilisateurs (correspond au backend)
export type UserRole =
  | "VISITOR"
  | "MEMBER"
  | "CELL_LEADER"
  | "PASTOR"
  | "ADMIN_FINANCE"
  | "SUPER_ADMIN";

// Utilisateur
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  churchId?: string;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

// Profil pasteur (One-to-One avec User)
export interface PastorProfile {
  id: string;
  userId: string;
  user?: User;
  bio?: string;
  photoUrl?: string;
  slug: string;
  churchId?: string;
  church?: Church;
  isPublic: boolean;
}

// Église / Congrégation
export interface Church {
  id: string;
  name: string;
  slug: string;
  city: string;
  region: string;
  address?: string;
  phone?: string;
  email?: string;
  latitude?: number;
  longitude?: number;
  sundayServiceTime?: string;
  pastorId?: string;
  pastor?: PastorProfile;
  isActive: boolean;
  createdAt: string;
}

// Ministère
export interface Ministry {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  churchId: string;
  church?: Church;
  leaderId?: string;
  isActive: boolean;
}

// Types de contenu
export type ContentType = "SERMON" | "ARTICLE" | "STUDY" | "RESOURCE";
export type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

// Contenu unifié (sermons + articles + études)
export interface Content {
  id: string;
  type: ContentType;
  title: string;
  slug: string;
  excerpt?: string;
  body?: string;
  audioUrl?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  duration?: number; // en secondes
  authorId?: string;
  author?: User;
  churchId?: string;
  church?: Church;
  categoryId?: string;
  status: ContentStatus;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Catégorie de contenu
export interface ContentCategory {
  id: string;
  name: string;
  slug: string;
  type: ContentType;
}

// Événement
export type EventCategory =
  | "CULTE"
  | "CONFERENCE"
  | "RETRAITE"
  | "JEUNESSE"
  | "FORMATION"
  | "AUTRE";

export interface Event {
  id: string;
  title: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  startDate: string;
  endDate?: string;
  location?: string;
  city?: string;
  category: EventCategory;
  churchId?: string;
  church?: Church;
  maxAttendees?: number;
  registrationRequired: boolean;
  isPublic: boolean;
  createdAt: string;
}

// Inscription événement
export interface EventRegistration {
  id: string;
  eventId: string;
  event?: Event;
  userId: string;
  user?: User;
  qrCode?: string;
  checkedIn: boolean;
  createdAt: string;
}

// Campagne de dons
export interface Campaign {
  id: string;
  title: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  targetAmount?: number;
  currentAmount: number;
  currency: string; // XAF par défaut
  startDate?: string;
  endDate?: string;
  isActive: boolean;
  createdAt: string;
}

// Méthodes de paiement
export type PaymentMethod = "MTN_MOMO" | "ORANGE_MONEY" | "CARD" | "TRANSFER";
export type DonationStatus =
  | "PENDING"
  | "COMPLETED"
  | "FAILED"
  | "REFUNDED";

// Don
export interface Donation {
  id: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: DonationStatus;
  donorId?: string;
  donor?: User;
  campaignId?: string;
  campaign?: Campaign;
  transactionRef?: string;
  receiptUrl?: string;
  createdAt: string;
}

// Fichier média
export interface MediaFile {
  id: string;
  url: string;
  publicId: string; // Cloudinary ID
  type: "IMAGE" | "AUDIO" | "VIDEO" | "DOCUMENT";
  filename: string;
  size: number;
  mimeType: string;
  relatedType?: string; // polymorphique
  relatedId?: string;
  uploadedById?: string;
  createdAt: string;
}

// Contact (formulaire public)
export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  churchId?: string;
  isRead: boolean;
  createdAt: string;
}

// Abonné newsletter
export interface NewsletterSubscriber {
  id: string;
  email: string;
  firstName?: string;
  isActive: boolean;
  createdAt: string;
}

// Témoignage
export interface Testimonial {
  id: string;
  authorId: string;
  author?: User;
  content: string;
  isApproved: boolean;
  createdAt: string;
}

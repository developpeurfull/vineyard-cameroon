// ═══════════════════════════════════════════════════════════
// TYPES RÉPONSES API — Vineyard Cameroun
// Correspondent au format de réponse du backend Express
// ═══════════════════════════════════════════════════════════

// Réponse API standard (succès simple)
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
}

// Réponse API avec pagination
export interface PaginatedResponse<T = unknown> {
  success: boolean;
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Réponse d'erreur API
export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]> | null;
}

// Paramètres de pagination
export interface PaginationParams {
  page?: number;
  limit?: number;
}

// Paramètres de recherche
export interface SearchParams extends PaginationParams {
  q?: string;
  sort?: string;
  order?: "asc" | "desc";
}

// Réponse d'authentification
export interface AuthResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
  };
  accessToken: string;
  refreshToken: string;
}
